import type { ClassUnit } from './types';

// Computer science: networks and the internet.
export const CS_5: ClassUnit[] = [
  {
    id: 'cs-networks',
    title: 'Networks and the internet',
    summary: 'Follow data across the internet as packets, from IP addresses, subnets and routing through TCP, DNS, HTTP and HTML, and protect it against noise with parity, checksums, CRCs and Hamming codes.',
    lessons: [
      {
        id: 'cs-networks-internet',
        title: 'Packets, addresses and routing',
        summary: 'Explain how the internet carries data as packets, work out IP subnets by hand and with `ipaddress`, follow a packet through routing tables, choose between TCP and UDP, and place each job in the layer model.',
        blocks: [
          {
            t: 'p',
            text: 'A **network** is a set of devices joined by links so that they can exchange data. The devices that run programs (laptops, phones, printers, servers) are **hosts**; the boxes in between that pass data along are **switches** and **routers**. Links may be copper cable, glass fibre carrying light, or radio (Wi-Fi and mobile). A network inside one building is a **local area network (LAN)**; one spanning towns or countries is a **wide area network (WAN)**.'
          },
          {
            t: 'p',
            text: 'The **internet** is a network of networks: tens of thousands of separately run networks that agree to carry each other\'s data. They can do that because they all follow the same rules, called **protocols**. A protocol fixes the format of the messages (which bits mean what) and what each side must do when one arrives. A message or a photo is just bytes (the lesson on text, images and sound); this lesson asks how those bytes are cut up, how they find their way across many links, and who makes sure they all arrived.'
          },
          {
            t: 'p',
            text: 'Two numbers describe a link. Its **bandwidth** is how many bits per second it can send, such as 20 Mbit/s (20 million bits per second). Its **latency** is the delay before the first bit reaches the far end. A 6 MB photo (48 million bits) needs 48 ÷ 20 = 2.4 s on a 20 Mbit/s link, plus the latency.'
          },
          {
            t: 'p',
            text: '**Circuits or packets?** The old telephone network used **circuit switching**: dialling reserved a complete path of wires for your call until you hung up. Computers talk in bursts (a page loads, then nothing for a minute), so a reserved circuit would sit idle most of the time. In the 1960s Paul Baran in the USA and Donald Davies at the National Physical Laboratory in the UK proposed a different idea, and Davies named the pieces **packets**.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Packet switching',
            text: [
              'A message is cut into short blocks called **packets**. Each has a **header** (where it is from, where it is going, which piece it is) and a **payload** (a slice of the data).',
              'Each packet travels on its own, sharing links with packets from other conversations. A router that receives packets faster than it can send them keeps the extra in a **queue** (the lesson on data structures) and drops packets when the queue is full.',
              'Packets may take different routes, so they can arrive out of order, twice or not at all. The receiver uses the numbers in the headers to reorder them and notice gaps.',
              'Why it wins: no link sits reserved and idle, traffic can flow round a broken link, and only a lost packet is sent again, not the whole message.'
            ]
          },
          {
            t: 'code',
            title: 'Cut a message into packets and put it back together',
            code: `import random

def make_packets(message, src, dst, size):
    """Cut message into numbered packets of at most size characters."""
    packets = []
    for seq, start in enumerate(range(0, len(message), size)):
        header = {'src': src, 'dst': dst, 'seq': seq}
        packets.append((header, message[start:start + size]))
    return packets

msg = 'Club meeting moved to Thursday, 4pm, room 12. Bring the cup!'
packets = make_packets(msg, '192.168.1.20', '203.0.113.9', 16)
for h, payload in packets:
    print(f"seq {h['seq']}: {h['src']} -> {h['dst']}  {payload!r}")

random.seed(2)
random.shuffle(packets)               # the network may reorder them
print('arrival order:', [h['seq'] for h, _ in packets])

packets.sort(key=lambda pk: pk[0]['seq'])     # the receiver sorts
print('reassembled:', ''.join(payload for _, payload in packets))`,
            output: `seq 0: 192.168.1.20 -> 203.0.113.9  'Club meeting mov'
seq 1: 192.168.1.20 -> 203.0.113.9  'ed to Thursday, '
seq 2: 192.168.1.20 -> 203.0.113.9  '4pm, room 12. Br'
seq 3: 192.168.1.20 -> 203.0.113.9  'ing the cup!'
arrival order: [1, 2, 3, 0]
reassembled: Club meeting moved to Thursday, 4pm, room 12. Bring the cup!`,
            explain: [
              'Each packet is a pair (header, payload). The header holds the source and destination addresses and a **sequence number** `seq` saying which piece this is.',
              '`random.shuffle` with a fixed seed stands in for the network reordering packets, as happens when they take different routes or wait in different queues.',
              'Sorting on the sequence number restores the message, which is why every reliable protocol numbers its data.'
            ]
          },
          {
            t: 'p',
            text: 'Routers work by **store and forward**: a router must receive a whole packet, and check it, before it sends it on. That seems slow, but cutting a message into packets lets the links work at the same time, like a production line. While packet 2 crosses the first link, packet 1 is already crossing the second.'
          },
          {
            t: 'p',
            text: 'Here is the timing. A message of M bits is cut into n packets, each with an H-bit header, and crosses h links of R bits per second. Each packet takes `(M/n + H)/R` seconds per link. The first packet arrives after h link-times and the rest follow one per link-time, so, ignoring travel time along the wires, the total is `T(n) = (n + h − 1)(M/n + H)/R`.'
          },
          {
            t: 'example',
            title: 'How many packets is best?',
            question: 'A 10 kB file (M = 80 000 bits) crosses h = 4 links of R = 1 Mbit/s, with a 40-byte header (H = 320 bits) per packet. Find the delivery time as 1, 10 and 1000 packets, then the best n.',
            steps: [
              'One packet of 80 320 bits: T = 4 × 80 320 ÷ 1 000 000 ≈ 0.321 s. Every router waits for the whole file.',
              '10 packets of 8320 bits: T = 13 × 8320 ÷ 1 000 000 ≈ 0.108 s. The links overlap their work.',
              '1000 packets of 400 bits: T = 1003 × 400 ÷ 1 000 000 ≈ 0.401 s. Four fifths of every packet is header.',
              'Multiply out: `R·T(n) = M + nH + (h − 1)M/n + (h − 1)H`. Differentiate in n (Differentiation, in the Learn tab): `R·T′(n) = H − (h − 1)M/n²`, zero when `n = √((h − 1)M/H) = √750 ≈ 27.4`. Checking whole numbers, T(27) ≈ 98.489 ms just beats T(28) ≈ 98.491 ms.'
            ],
            answer: 'About 27 packets is fastest, roughly 98.5 ms, a third of the time for one big packet. Too few packets waste the pipeline; too many waste bits on headers. Real networks fix a maximum packet size instead, typically 1500 bytes on Ethernet.'
          },
          {
            t: 'code',
            title: 'Store and forward: time against packet count',
            code: `M = 80_000      # message size in bits (a 10 kB file)
H = 320         # header bits per packet (40 bytes)
h = 4           # links on the path
R = 1_000_000   # bits per second on each link

def total_ms(n):
    """Time until the last of n packets reaches the far end."""
    packet_bits = M / n + H
    return (n + h - 1) * packet_bits / R * 1000

for n in [1, 10, 27, 100, 1000]:
    print(f'{n:5} packets: {total_ms(n):7.2f} ms')
best = min(range(1, 2001), key=total_ms)
print('best number of packets:', best)
print(f'calculus says n = sqrt((h-1)M/H) = {((h - 1) * M / H) ** 0.5:.1f}')`,
            output: `    1 packets:  321.28 ms
   10 packets:  108.16 ms
   27 packets:   98.49 ms
  100 packets:  115.36 ms
 1000 packets:  401.20 ms
best number of packets: 27
calculus says n = sqrt((h-1)M/H) = 27.4`,
            explain: [
              '`total_ms` is the formula T(n) = (n + h − 1)(M/n + H)/R, converted to milliseconds.',
              '`min(range(1, 2001), key=total_ms)` tries every packet count and keeps the fastest: a brute-force check of the calculus. The curve below is flat near the best, so 20 to 40 packets are almost as good.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Delivery time of a 10 kB file over 4 links',
              xlabel: 'number of packets n',
              ylabel: 'time (ms)',
              series: [
                {
                  kind: 'line',
                  x: [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 35, 40, 50, 60, 70, 80, 100, 120, 150, 200, 250, 300, 400],
                  y: [321.3, 201.6, 161.9, 142.2, 130.6, 122.9, 113.5, 108.2, 104.8, 101.8, 99.36, 98.56, 98.56, 99.02, 99.76, 101.8, 104.2, 106.8, 109.6, 115.4, 121.4, 130.6, 146.2, 161.9, 177.8, 209.6],
                  label: 'delivery time T(n)'
                }
              ],
              marks: [
                { x: 27, y: 98.49, label: 'best: n = 27' },
                { x: 1, y: 321.3, label: 'one big packet' }
              ]
            }
          },
          {
            t: 'p',
            text: '**IP addresses.** To deliver a packet, every host needs an address. On the internet this is its **IP address** (IP stands for Internet Protocol). In version 4 (IPv4) an address is 32 bits, written as its four bytes in decimal with dots between them: **dotted decimal**. So 192.168.1.20 is the bytes 192, 168, 1 and 20, or in binary (the lesson on binary) `11000000 10101000 00000001 00010100`.'
          },
          {
            t: 'p',
            text: '32 bits give 2³² ≈ 4.3 billion addresses, fewer than the devices online today. **IPv6** uses 128 bits, written in hex like 2001:db8::1. Homes and schools reuse **private addresses** (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16), and the home router swaps them for its one public address on the way out (**network address translation**, NAT). Addresses such as 203.0.113.9 in this class come from blocks set aside for documentation.'
          },
          {
            t: 'p',
            text: 'An address has two parts, like a street name and a house number: the **network part** says which network the host is on, the **host part** which host on it. The **prefix length** after a slash says how many bits are network part: in 192.168.1.20/24 the first 24 bits (192.168.1) name the network and the last 8 (.20) the host. The same split written as 24 ones then 8 zeros is the **subnet mask** 255.255.255.0. A block of addresses sharing a prefix is a **subnet**.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'Mask, network address and broadcast address',
            text: [
              'For prefix length p, the **mask** is p ones followed by 32 − p zeros.',
              'The **network address** is `address AND mask`, the bitwise AND from the lesson on Boolean logic: it keeps the network bits and sets every host bit to 0.',
              'The **broadcast address** is the network address with every host bit set to 1. A packet sent there goes to every host on the subnet.',
              'The subnet holds 2³²⁻ᵖ addresses. The first (network) and last (broadcast) are reserved, so 2³²⁻ᵖ − 2 are usable for hosts (for p ≤ 30).',
              'Two hosts are on the **same subnet** when their network addresses are equal. They can then send to each other directly; otherwise packets go to the subnet\'s **default gateway**, a router.'
            ]
          },
          {
            t: 'table',
            caption: 'Each extra bit of prefix halves the subnet',
            head: ['Prefix', 'Mask', 'Addresses', 'Usable hosts'],
            rows: [
              ['/8', '255.0.0.0', '16 777 216', '16 777 214'],
              ['/16', '255.255.0.0', '65 536', '65 534'],
              ['/24', '255.255.255.0', '256', '254'],
              ['/25', '255.255.255.128', '128', '126'],
              ['/26', '255.255.255.192', '64', '62'],
              ['/27', '255.255.255.224', '32', '30'],
              ['/28', '255.255.255.240', '16', '14'],
              ['/30', '255.255.255.252', '4', '2']
            ]
          },
          {
            t: 'example',
            title: 'Network and broadcast address by hand',
            question: 'A tablet has address 192.168.10.77/26. Find the mask, the network address, the broadcast address and the range of usable host addresses. Are 192.168.10.100 and 192.168.10.130 on the same subnet?',
            steps: [
              'p = 26: 24 ones fill three bytes (255.255.255) and 2 more start the last byte: `11000000` = 192. Mask = 255.255.255.192.',
              'A mask byte of 255 keeps a byte unchanged, so only the last byte needs work: 77 = `01001101`, and `01001101 AND 11000000 = 01000000` = 64. Network address = 192.168.10.64.',
              'Set the 6 host bits to 1: `01111111` = 127. Broadcast address = 192.168.10.127, and the usable hosts are .65 to .126: 2⁶ − 2 = 62 addresses.',
              'Other hosts: 100 AND 192 = 64, the same network, but 130 = `10000010` gives 130 AND 192 = 128, a different network.'
            ],
            answer: 'Mask 255.255.255.192; network 192.168.10.64/26; broadcast 192.168.10.127; hosts 192.168.10.65 to 192.168.10.126. The tablet can reach 192.168.10.100 directly, but packets for 192.168.10.130 must go through the router.'
          },
          {
            t: 'code',
            title: 'Subnets with bit operations, then with ipaddress',
            code: `import ipaddress

def to_int(dotted):
    a, b, c, d = (int(part) for part in dotted.split('.'))
    return (a << 24) | (b << 16) | (c << 8) | d

def to_dotted(n):
    return '.'.join(str((n >> s) & 255) for s in (24, 16, 8, 0))

addr, p = '192.168.10.77', 26
mask = (0xFFFFFFFF << (32 - p)) & 0xFFFFFFFF
net = to_int(addr) & mask
bcast = net | (~mask & 0xFFFFFFFF)
print('mask     ', to_dotted(mask), f'{mask:032b}')
print('network  ', to_dotted(net))
print('broadcast', to_dotted(bcast))
print('hosts    ', 2 ** (32 - p) - 2)

n = ipaddress.ip_interface(f'{addr}/{p}').network
print('ipaddress:', n, n.netmask, n.broadcast_address, n.num_addresses - 2)
for other in ['192.168.10.100', '192.168.10.130']:
    print(other, 'on the same subnet?', ipaddress.ip_address(other) in n)`,
            output: `mask      255.255.255.192 11111111111111111111111111000000
network   192.168.10.64
broadcast 192.168.10.127
hosts     62
ipaddress: 192.168.10.64/26 255.255.255.192 192.168.10.127 62
192.168.10.100 on the same subnet? True
192.168.10.130 on the same subnet? False`,
            explain: [
              '`to_int` packs the four bytes into one 32-bit number with left shifts (the lesson on binary arithmetic); `to_dotted` unpacks it with right shifts and `& 255`.',
              'The mask is 32 ones shifted left by 32 − p places; Python integers never overflow, so `& 0xFFFFFFFF` cuts it back to 32 bits. `~mask` (NOT) has ones in the host positions, so `net | ~mask` is the broadcast address.',
              'In the `ipaddress` module, `ip_interface` holds an address with its prefix, `.network` is its subnet, and `in` tests membership.'
            ]
          },
          {
            t: 'check',
            q: 'A laptop is 10.0.5.23/16 and the printer is 10.0.200.9. Can they talk directly? What if the prefix were /24 instead?',
            a: 'With /16 the network part is the first two bytes, 10.0 for both, so both are on 10.0.0.0/16 and talk directly. With /24 the network parts are 10.0.5 and 10.0.200, which differ, so the laptop sends its packets to the router.'
          },
          {
            t: 'p',
            text: '**Routing.** When the destination is on another network, the packet goes to a **router**. A router joins several networks. For each packet that arrives it looks up the destination address in its **routing table** and forwards the packet one hop further, to the next router or onto the destination\'s own network. No router knows the whole path. Each knows only the best next step, like the signposts at each junction of a road.'
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'Forwarding by longest prefix match',
            text: [
              'A routing table lists entries destination network → next hop (or "direct" for a network the router is plugged into).',
              'For a packet to address A, find every entry whose network contains A, and use the one with the **longest prefix**: the most specific description of where A is.',
              '0.0.0.0/0 matches every address. It is the **default route**: "if you know nothing better, send it upstream".',
              'Each router lowers the packet\'s **time to live** (TTL), a counter in the IP header, by 1 and drops it at 0, so a packet caught in a loop cannot circle forever.'
            ]
          },
          {
            t: 'table',
            caption: 'Routing table of router R1 at a school',
            head: ['Destination', 'Next hop', 'Meaning'],
            rows: [
              ['10.1.0.0/16', 'direct', 'the school network'],
              ['10.1.8.0/24', '10.1.0.2', 'the science block, behind router R2'],
              ['10.2.0.0/16', '10.9.0.2', 'a partner school, through router R3'],
              ['10.9.0.0/24', 'direct', 'the link to R3 and to the provider'],
              ['0.0.0.0/0', '10.9.0.1', 'everything else: the internet provider']
            ]
          },
          {
            t: 'example',
            title: 'Choosing the next hop',
            question: 'Using R1\'s table, where does R1 send packets for 10.1.8.40, 10.1.3.7, 10.2.4.4 and 203.0.113.9?',
            steps: [
              '10.1.8.40 matches 10.1.0.0/16 (first 16 bits 10.1), 10.1.8.0/24 (first 24 bits 10.1.8) and 0.0.0.0/0. The longest prefix is /24: next hop 10.1.0.2 (router R2).',
              '10.1.3.7 matches 10.1.0.0/16 and 0.0.0.0/0, but not 10.1.8.0/24 (third byte 3, not 8). The longest match is /16: deliver directly.',
              '10.2.4.4: matches 10.2.0.0/16 and the default route. Next hop 10.9.0.2 (R3).',
              '203.0.113.9: only the default route matches. Next hop 10.9.0.1, the internet provider.'
            ],
            answer: '10.1.8.40 → 10.1.0.2; 10.1.3.7 → direct; 10.2.4.4 → 10.9.0.2; 203.0.113.9 → 10.9.0.1. The specific /24 entry overrides the broader /16 for the science block.'
          },
          {
            t: 'code',
            title: 'A router\'s forwarding decision',
            code: `import ipaddress

table = [('10.1.0.0/16', 'direct'),
         ('10.1.8.0/24', '10.1.0.2'),
         ('10.2.0.0/16', '10.9.0.2'),
         ('10.9.0.0/24', 'direct'),
         ('0.0.0.0/0', '10.9.0.1')]
table = [(ipaddress.ip_network(net), hop) for net, hop in table]

def next_hop(dest):
    addr = ipaddress.ip_address(dest)
    matches = [(net, hop) for net, hop in table if addr in net]
    return max(matches, key=lambda m: m[0].prefixlen)

for dest in ['10.1.8.40', '10.1.3.7', '10.2.4.4', '203.0.113.9']:
    net, hop = next_hop(dest)
    print(f'{dest:<12} matches {str(net):<12} -> {hop}')`,
            output: `10.1.8.40    matches 10.1.8.0/24  -> 10.1.0.2
10.1.3.7     matches 10.1.0.0/16  -> direct
10.2.4.4     matches 10.2.0.0/16  -> 10.9.0.2
203.0.113.9  matches 0.0.0.0/0    -> 10.9.0.1`,
            explain: [
              '`ipaddress.ip_network` turns each text entry into a network object, so `addr in net` does the mask-and-compare test from the subnet box.',
              '`matches` collects every entry containing the address; the default route 0.0.0.0/0 is always among them, so the list is never empty.',
              '`max(..., key=prefixlen)` picks the longest prefix. Internet core routers hold around a million entries and use special trees and hardware to do this lookup millions of times a second.'
            ]
          },
          {
            t: 'p',
            text: 'Where do routing tables come from? Inside one organisation, routers tell each other about their links and the delay on each, so each builds the same weighted graph and runs **Dijkstra\'s shortest-path algorithm** (the lesson on graphs) from itself, remembering only the **first hop** towards each destination: **link-state routing**. Between the separately run networks of the internet, a protocol called BGP passes on which networks can be reached through whom. When a link fails, routers recompute and traffic flows round the break.'
          },
          {
            t: 'p',
            text: '**TCP and UDP.** IP delivers packets on a **best-effort** basis: no promise that they arrive, arrive once or arrive in order. Programs rarely use it bare. Two **transport protocols** sit on top, and both add **port numbers**: 16-bit numbers that say which program on the host the data is for. A web server listens on port 443 (port 80 without encryption) and a DNS server on port 53. An IP address picks the computer and a port picks the program, like a building address and a flat number.'
          },
          {
            t: 'table',
            caption: 'Transmission Control Protocol and User Datagram Protocol',
            head: ['', 'TCP', 'UDP'],
            rows: [
              [
                'Before sending',
                'a handshake sets up a connection',
                'nothing: just send'
              ],
              [
                'Delivery',
                'every byte arrives, or the sender is told it failed',
                'best effort: datagrams may be lost'
              ],
              [
                'Order',
                'bytes come out in the order sent',
                'datagrams may arrive out of order'
              ],
              ['Header', 'at least 20 bytes', '8 bytes'],
              ['Delay', 'waits while lost data is sent again', 'never waits'],
              [
                'Used for',
                'web pages, email, file downloads',
                'live voice and video calls, online games, DNS lookups'
              ]
            ]
          },
          {
            t: 'p',
            text: 'TCP builds reliability out of unreliable parts. It opens with a **three-way handshake**: SYN ("let\'s talk; my numbers start here"), SYN-ACK in reply, then ACK. Every byte has a **sequence number**, and the receiver sends **acknowledgements** (ACKs) saying "I have everything up to byte n". The sender keeps a copy of anything unacknowledged and sends it again after a timeout. TCP also slows down when losses suggest the network is overloaded (**congestion control**).'
          },
          {
            t: 'p',
            text: 'Why would anyone choose UDP? In a video call, a piece of speech that arrives half a second late after being sent again is useless: it is better to skip it and carry on. A DNS lookup is one small question and one small answer, so a handshake would double the waiting; if the answer is lost, the program just asks again.'
          },
          {
            t: 'code',
            title: 'Reliable delivery over a lossy link',
            code: `import random

def lossy(item, loss=0.3):
    """Deliver item, or lose it (return None) with probability loss."""
    return None if random.random() < loss else item

random.seed(15)
words = ['Chess', ' club', ' is', ' on', ' at', ' four', '.']

# UDP style: send each segment once and hope
got = [lossy(w) for w in words]
print('UDP:', ''.join(w for w in got if w),
      f'({sum(w is not None for w in got)} of {len(words)} arrived)')

# TCP style, stop-and-wait: resend until an ACK comes back
received, sends, repeats = [], 0, 0
for seq, w in enumerate(words):
    while True:
        sends += 1
        seg = lossy((seq, w))                  # data segment
        if seg and seg[0] == len(received):    # the piece we expect
            received.append(seg[1])
        elif seg:
            repeats += 1                       # a copy we already have
        ack = lossy(seq) if seg else None      # acknowledgement
        if ack is not None:
            break
print('TCP:', ''.join(received))
print('transmissions:', sends, 'for', len(words), 'segments;',
      repeats, 'repeat copies thrown away')`,
            output: `UDP: Chess is at. (4 of 7 arrived)
TCP: Chess club is on at four.
transmissions: 14 for 7 segments; 2 repeat copies thrown away`,
            explain: [
              '`lossy` loses 30% of everything, data and acknowledgements alike. The UDP-style sender sends each piece once, so the message arrives with holes.',
              'The TCP-style sender (a simple version called **stop-and-wait**) repeats each segment until its ACK arrives. If only the ACK was lost, the receiver gets a sequence number it already has and throws the copy away.',
              'A round trip succeeds when both the data and its ACK survive, with probability 0.7 × 0.7 = 0.49, so we expect 1 ÷ 0.49 ≈ 2.04 sends per segment, about 14 for 7. Reliability takes extra time and traffic.'
            ]
          },
          {
            t: 'p',
            text: '**The layer model.** Networking software is built in **layers**. Each layer solves one problem and relies on the layer below as a service without caring how it works, the idea of abstraction from the lesson on software engineering. The internet\'s own model has four layers. The older seven-layer OSI model is still used for numbering, so engineers call IP "layer 3" and Ethernet "layer 2".'
          },
          {
            t: 'table',
            caption: 'The TCP/IP layer model',
            head: ['Layer', 'Its job', 'Examples', 'Unit of data', 'OSI number'],
            rows: [
              [
                'Application',
                'what programs say to each other',
                'HTTP, DNS, email',
                'message',
                '7 (5 to 7)'
              ],
              [
                'Transport',
                'which program; reliability and order',
                'TCP, UDP',
                'segment or datagram',
                '4'
              ],
              [
                'Internet',
                'addresses and routing across networks',
                'IPv4, IPv6',
                'packet',
                '3'
              ],
              [
                'Link',
                'one hop across one link',
                'Ethernet, Wi-Fi',
                'frame',
                '2 (and 1, the signal)'
              ]
            ]
          },
          {
            t: 'box',
            kind: 'model',
            title: 'Encapsulation',
            text: [
              'Going down at the sender, each layer puts its own **header** in front of what the layer above gave it: TCP or UDP header, then IP header, then a link header (plus a trailer with a check value for errors).',
              'Going up at the receiver, each layer reads and removes its own header and passes the rest up.',
              'Routers in the middle only look as far as the IP header.'
            ]
          },
          {
            t: 'code',
            title: 'Encapsulation: headers inside headers',
            code: `import struct

data = 'see you at 5'.encode('utf-8')                 # application
udp = struct.pack('!HHHH', 50000, 5000, 8 + len(data), 0) + data
src, dst = bytes([192, 168, 1, 20]), bytes([203, 0, 113, 9])
packet = struct.pack('!BB', 64, 17) + src + dst + udp  # toy IP header

for name, chunk in [('message', data), ('UDP datagram', udp),
                    ('IP packet', packet)]:
    print(f'{name:<13}{len(chunk):3} bytes: {chunk[:10].hex(" ")} ...')

# The receiver unwraps it, one layer at a time
ttl, proto = struct.unpack('!BB', packet[:2])
ip_src = '.'.join(str(b) for b in packet[2:6])
ip_dst = '.'.join(str(b) for b in packet[6:10])
print('IP : ttl', ttl, 'protocol', proto, 'from', ip_src, 'to', ip_dst)
sport, dport, length, _ = struct.unpack('!HHHH', packet[10:18])
print('UDP: port', sport, '->', dport, 'length', length)
print('app:', packet[18:].decode('utf-8'))`,
            output: `message       12 bytes: 73 65 65 20 79 6f 75 20 61 74 ...
UDP datagram  20 bytes: c3 50 13 88 00 14 00 00 73 65 ...
IP packet     30 bytes: 40 11 c0 a8 01 14 cb 00 71 09 ...
IP : ttl 64 protocol 17 from 192.168.1.20 to 203.0.113.9
UDP: port 50000 -> 5000 length 20
app: see you at 5`,
            explain: [
              '`struct.pack(\'!HHHH\', ...)` writes four 16-bit numbers, most significant byte first (`!`). This is the real 8-byte UDP header: source port, destination port, length and a checksum (0 here; the lesson on error detection computes it).',
              'In hex, port 50000 is `c3 50` and port 5000 is `13 88`. The toy IP header adds TTL 64 (`40`), protocol 17 (`11`, the real number for UDP) and the addresses; a real IPv4 header has more fields and at least 20 bytes.',
              '`struct.unpack` peels off one header per layer until only the 12-byte message is left.'
            ]
          },
          {
            t: 'note',
            text: 'The internet and the web are not the same thing. The internet is the packet-carrying system of this lesson; the web is one application that runs on it, alongside email, video calls and games. The next lesson climbs to the application layer: DNS, HTTP and HTML.'
          }
        ],
        practice: [
          {
            q: 'A laptop has address 172.16.45.200/20. Find the mask, the network address, the broadcast address and the number of usable host addresses. Is 172.16.50.1 on the same subnet?',
            a: 'A /20 mask has 16 ones in the first two bytes and 4 in the third: 11110000 = 240, so the mask is 255.255.240.0. Third byte: 45 = 00101101, and 00101101 AND 11110000 = 00100000 = 32, so the network is 172.16.32.0 (the fourth byte becomes 0). For the broadcast, set the 12 host bits to 1: the third byte becomes 00101111 = 47 and the fourth 255, giving 172.16.47.255. Usable hosts: 2¹² − 2 = 4094. For 172.16.50.1: 50 = 00110010, and 50 AND 240 = 48 ≠ 32, so it is on a different subnet (172.16.48.0/20).'
          },
          {
            q: 'A router has entries 10.0.0.0/8 → R1, 10.20.0.0/16 → R2, 10.20.30.0/24 → R3 and 0.0.0.0/0 → R4. Where does it send packets for 10.20.30.40, 10.20.31.5, 10.99.1.1 and 192.0.2.1?',
            a: '10.20.30.40 matches all four entries; the longest is /24, so R3. 10.20.31.5 matches /8, /16 and /0 but not 10.20.30.0/24 (third byte 31), so R2. 10.99.1.1 matches /8 and /0, so R1. 192.0.2.1 matches only the default route, so R4.'
          },
          {
            q: 'A 2 MB file (16 million bits) crosses 4 store-and-forward links of 10 Mbit/s. Ignoring headers and travel time along the wires, how long does it take as one block, and as 100 equal packets?',
            a: 'One block: each link takes 16 ÷ 10 = 1.6 s and each router waits for the whole block, so 4 × 1.6 = 6.4 s. 100 packets of 0.16 Mbit take 0.016 s per link; the total is (n + h − 1) link-times = (100 + 4 − 1) × 0.016 = 103 × 0.016 = 1.648 s, about a quarter of the time.'
          },
          {
            q: 'A 1000-byte message is sent with TCP (20-byte header) inside IPv4 (20-byte header) inside an Ethernet frame (14-byte header and 4-byte trailer). How many bytes go on the wire, and what fraction is the message? Repeat for a 10-byte chat message. Which transport protocol would you choose for a live video call, and why?',
            a: '1000 + 20 + 20 + 14 + 4 = 1058 bytes, of which 1000 ÷ 1058 ≈ 94.5% is the message. For 10 bytes: 10 + 58 = 68 bytes, and only 10 ÷ 68 ≈ 14.7% is the message, so tiny packets waste most of the link on headers. For a live video call, UDP: late data is useless, so waiting for resent pieces (as TCP does) would make the picture freeze; it is better to skip a lost piece and carry on.'
          }
        ],
        exercises: [
          {
            task: 'Write `same_subnet(a, b, p)` that returns True when the dotted addresses a and b have the same network address under prefix length p. Use bit operations (shifts, AND), not the `ipaddress` module. For each test case print a line like `192.168.10.77 and 192.168.10.100 /26: True`.',
            starter: `def to_int(dotted):
    a, b, c, d = (int(part) for part in dotted.split('.'))
    return (a << 24) | (b << 16) | (c << 8) | d

def same_subnet(a, b, p):
    # Build the mask, then compare the two network addresses.
    return False

tests = [('192.168.10.77', '192.168.10.100', 26),
         ('192.168.10.77', '192.168.10.130', 26),
         ('10.0.5.23', '10.0.200.9', 16),
         ('10.0.5.23', '10.0.200.9', 24)]
for a, b, p in tests:
    print(f'{a} and {b} /{p}: {same_subnet(a, b, p)}')`,
            hint: 'The mask is `(0xFFFFFFFF << (32 - p)) & 0xFFFFFFFF`. Then compare `to_int(a) & mask` with `to_int(b) & mask`.',
            solution: `def to_int(dotted):
    a, b, c, d = (int(part) for part in dotted.split('.'))
    return (a << 24) | (b << 16) | (c << 8) | d

def same_subnet(a, b, p):
    mask = (0xFFFFFFFF << (32 - p)) & 0xFFFFFFFF
    return (to_int(a) & mask) == (to_int(b) & mask)

tests = [('192.168.10.77', '192.168.10.100', 26),
         ('192.168.10.77', '192.168.10.130', 26),
         ('10.0.5.23', '10.0.200.9', 16),
         ('10.0.5.23', '10.0.200.9', 24)]
for a, b, p in tests:
    print(f'{a} and {b} /{p}: {same_subnet(a, b, p)}')`,
            output: `192.168.10.77 and 192.168.10.100 /26: True
192.168.10.77 and 192.168.10.130 /26: False
10.0.5.23 and 10.0.200.9 /16: True
10.0.5.23 and 10.0.200.9 /24: False`
          },
          {
            task: 'A school has the block 192.168.50.0/24 and wants four equal subnets, one per classroom. Use `ipaddress.ip_network(...).subnets(new_prefix=26)` and, for each subnet, print a line like `192.168.50.0/26: hosts 192.168.50.1 to 192.168.50.62 (62)`.',
            starter: `import ipaddress

block = ipaddress.ip_network('192.168.50.0/24')
# Split the block into /26 subnets and print one line for each.
for s in [block]:
    print(s, 'has', s.num_addresses, 'addresses')`,
            hint: 'Loop over `block.subnets(new_prefix=26)`. For a subnet `s`, the first host is `s.network_address + 1`, the last is `s.broadcast_address - 1`, and there are `s.num_addresses - 2` hosts.',
            solution: `import ipaddress

block = ipaddress.ip_network('192.168.50.0/24')
for s in block.subnets(new_prefix=26):
    first = s.network_address + 1
    last = s.broadcast_address - 1
    print(f'{s}: hosts {first} to {last} ({s.num_addresses - 2})')`,
            output: `192.168.50.0/26: hosts 192.168.50.1 to 192.168.50.62 (62)
192.168.50.64/26: hosts 192.168.50.65 to 192.168.50.126 (62)
192.168.50.128/26: hosts 192.168.50.129 to 192.168.50.190 (62)
192.168.50.192/26: hosts 192.168.50.193 to 192.168.50.254 (62)`
          },
          {
            task: 'Build router A\'s routing table from shortest paths. The links between routers A to F have the delays (in ms) given in `links`. Run Dijkstra\'s algorithm from A, remembering for every router the **first hop** on its shortest path, and print one line per destination in alphabetical order, like `B: next hop B, delay 2 ms`.',
            starter: `import heapq

links = {'A': {'B': 2, 'C': 2}, 'B': {'A': 2, 'C': 3, 'D': 3},
         'C': {'A': 2, 'B': 3, 'E': 2}, 'D': {'B': 3, 'E': 2, 'F': 4},
         'E': {'C': 2, 'D': 2, 'F': 3}, 'F': {'D': 4, 'E': 3}}

def routing_table(src):
    dist = {src: 0}
    first = {}
    # Dijkstra: pop the closest unfinished router, relax its links,
    # and record the first hop used to reach each router.
    return dist, first

dist, first = routing_table('A')
for dest in sorted(dist):
    if dest != 'A':
        print(f'{dest}: next hop {first.get(dest)}, delay {dist[dest]} ms')`,
            hint: 'Keep a heap of (delay, router, first_hop). Start with (0, \'A\', None). When you push a neighbour of A itself, its first hop is that neighbour; otherwise it inherits the first hop of the router you came from: `hop or nb`.',
            solution: `import heapq

links = {'A': {'B': 2, 'C': 2}, 'B': {'A': 2, 'C': 3, 'D': 3},
         'C': {'A': 2, 'B': 3, 'E': 2}, 'D': {'B': 3, 'E': 2, 'F': 4},
         'E': {'C': 2, 'D': 2, 'F': 3}, 'F': {'D': 4, 'E': 3}}

def routing_table(src):
    dist = {src: 0}
    first = {}
    heap = [(0, src, None)]
    done = set()
    while heap:
        d, node, hop = heapq.heappop(heap)
        if node in done:
            continue
        done.add(node)
        if hop:
            first[node] = hop
        for nb, w in links[node].items():
            if nb not in done and d + w < dist.get(nb, float('inf')):
                dist[nb] = d + w
                heapq.heappush(heap, (d + w, nb, hop or nb))
    return dist, first

dist, first = routing_table('A')
for dest in sorted(dist):
    if dest != 'A':
        print(f'{dest}: next hop {first.get(dest)}, delay {dist[dest]} ms')`,
            output: `B: next hop B, delay 2 ms
C: next hop C, delay 2 ms
D: next hop B, delay 5 ms
E: next hop C, delay 4 ms
F: next hop C, delay 7 ms`
          }
        ]
      },
      {
        id: 'cs-web',
        title: 'The web: DNS, HTTP and HTML',
        summary: 'Take a URL apart, follow a DNS lookup down the name hierarchy, write and read HTTP requests and responses, see how a browser turns HTML into a page, and encode text safely for transfer with UTF-8, percent-encoding and Base64.',
        blocks: [
          {
            t: 'p',
            text: 'The internet of the last lesson moves packets between IP addresses. The **World Wide Web** is one application running on top of it: pages of text, pictures and video, linked to each other and fetched by a **browser**. Tim Berners-Lee proposed it at CERN in 1989 with three ideas that still hold: a way to name every document (the **URL**), a protocol to fetch it (**HTTP**) and a language to write it in (**HTML**). Add the **DNS**, which turns names into addresses, and you have the whole of this lesson.'
          },
          {
            t: 'p',
            text: 'The web follows the **client–server** model. A **client** is a program that makes requests, such as a browser or a phone app. A **server** is a program that waits for requests and answers them, usually on a computer in a data centre; one server program can answer thousands of clients at once. Each exchange is a **request** followed by a **response**. Every click on a link sets off the same chain of events.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'What happens when you open a web address',
            text: [
              '1. The browser splits the URL into its parts: scheme, host name, path.',
              '2. It asks the DNS for the IP address of the host name, unless it remembers a recent answer.',
              '3. It opens a TCP connection to that address on port 443 (or 80), and for https sets up encryption.',
              '4. It sends an HTTP request for the path.',
              '5. The server sends back an HTTP response: a status code, some headers and the page\'s HTML.',
              '6. The browser turns the HTML into a tree of elements, finds the further files it needs (pictures, style sheets, scripts) and requests each one.',
              '7. It lays out and draws the page.'
            ]
          },
          {
            t: 'p',
            text: '**URLs.** A URL (uniform resource locator) names a resource and says how to fetch it. Its parts are separated by fixed punctuation, so a program can split it without guessing. The names example.org, example.net and example.com are reserved for teaching and documentation, so they are safe to use in examples.'
          },
          {
            t: 'table',
            caption: 'https://www.example.org:8080/club/news.html?year=2026&page=2#events',
            head: ['Part', 'In the example', 'Meaning'],
            rows: [
              ['scheme', '`https`', 'which protocol to use, before ://'],
              ['host', '`www.example.org`', 'the server\'s name, looked up with DNS'],
              [
                'port',
                '`8080`',
                'optional, after a colon; default 443 for https, 80 for http'
              ],
              ['path', '`/club/news.html`', 'which resource on that server'],
              [
                'query',
                '`year=2026&page=2`',
                'name=value settings after ?, joined by &'
              ],
              [
                'fragment',
                '`events`',
                'a place inside the page, after #; never sent to the server'
              ]
            ]
          },
          {
            t: 'p',
            text: 'A URL may only contain a small set of ASCII characters: letters, digits, `- . _ ~` and the separators. Anything else is **percent-encoded**: take the character\'s UTF-8 bytes (the lesson on text, images and sound) and write each one as % followed by two hex digits. A space (byte 32 = 0x20) becomes %20, the two bytes of é become %C3%A9, and an & inside a value becomes %26 so that it is not mistaken for a separator.'
          },
          {
            t: 'code',
            title: 'Take a URL apart, and percent-encode text',
            code: `import string

SAFE = set(string.ascii_letters + string.digits + '-._~')

def percent_encode(text):
    """Keep safe characters; write every other byte as %XX."""
    out = []
    for byte in text.encode('utf-8'):
        ch = chr(byte)
        out.append(ch if ch in SAFE else f'%{byte:02X}')
    return ''.join(out)

def parse_url(url):
    scheme, rest = url.split('://', 1)
    rest, _, fragment = rest.partition('#')
    rest, _, query = rest.partition('?')
    hostport, slash, path = rest.partition('/')
    host, _, port = hostport.partition(':')
    port = int(port) if port else {'http': 80, 'https': 443}[scheme]
    return {'scheme': scheme, 'host': host, 'port': port,
            'path': (slash + path) or '/', 'query': query,
            'fragment': fragment}

url = 'https://www.example.org:8080/club/news.html?year=2026&page=2#events'
parts = parse_url(url)
for name, part in parts.items():
    print(f'{name:<9}{part}')
print('settings:', dict(p.split('=') for p in parts['query'].split('&')))
print(percent_encode('café notes & ideas'))`,
            output: `scheme   https
host     www.example.org
port     8080
path     /club/news.html
query    year=2026&page=2
fragment events
settings: {'year': '2026', 'page': '2'}
caf%C3%A9%20notes%20%26%20ideas`,
            explain: [
              '`partition(sep)` splits a string at the first `sep` into (before, sep, after). Peeling off the fragment, then the query, then the path, follows the order of the separators #, ? and /.',
              'If no port is written, the scheme decides it: 80 for http and 443 for https. An empty path means the home page, /.',
              '`percent_encode` works on the UTF-8 **bytes**, not the characters, which is why é turns into two codes, %C3%A9. `f\'%{byte:02X}\'` writes a byte as two capital hex digits.'
            ]
          },
          {
            t: 'p',
            text: '**DNS: names to addresses.** Packets need IP addresses, but people remember names. The **Domain Name System** is the internet\'s directory, and no single computer holds all of it. Names are read right to left as a hierarchy: in www.example.org, the **root** sits above the **top-level domain** org, which contains the domain example.org, which contains the host www. Root servers know which servers run each top-level domain; those know which servers are **authoritative** (hold the real records) for each domain beneath them. Each level **delegates** to the one below, so millions of organisations each run their own small part.'
          },
          {
            t: 'table',
            caption: 'Common DNS record types',
            head: ['Record', 'Maps a name to', 'Example'],
            rows: [
              ['A', 'an IPv4 address', '`mail.example.org → 203.0.113.25`'],
              ['AAAA', 'an IPv6 address', '`mail.example.org → 2001:db8::25`'],
              [
                'CNAME',
                'another name (an alias): look that up instead',
                '`www.example.org → club.example.net`'
              ],
              [
                'NS',
                'the name servers in charge of a zone',
                '`example.org → ns.example.org`'
              ],
              [
                'MX',
                'the server that receives email for a domain',
                '`example.org → mail.example.org`'
              ]
            ]
          },
          {
            t: 'box',
            kind: 'method',
            title: 'How a resolver looks up a name',
            text: [
              'Your device asks a **resolver**, usually run by your internet provider or your home router, which does the work and remembers the answers.',
              'If the answer is not in its **cache**, the resolver asks a root server, which replies with a **referral**: "ask the org servers".',
              'It asks an org server, which refers it to example.org\'s authoritative name server, which finally answers. If the answer is a CNAME, the resolver starts again with the new name.',
              'Every record carries a **TTL** (time to live) in seconds, and the resolver may reuse the answer and the referrals until it runs out. Caching is why most lookups need no queries at all.'
            ]
          },
          {
            t: 'code',
            title: 'A DNS resolver with a cache',
            code: `SERVERS = {
    'root': {'org': ('NS', '.org'), 'net': ('NS', '.net')},
    '.org': {'example.org': ('NS', 'ns.example.org')},
    '.net': {'example.net': ('NS', 'ns.example.net')},
    'ns.example.org': {'www.example.org': ('CNAME', 'club.example.net'),
                       'mail.example.org': ('A', '203.0.113.25')},
    'ns.example.net': {'club.example.net': ('A', '198.51.100.7'),
                       'photos.example.net': ('A', '198.51.100.8')},
}
answers, zones, asked = {}, {}, []      # the resolver's caches

def ask(server, name):
    """One query: the server replies with its most specific record."""
    asked.append(server)
    labels = name.split('.')
    for i in range(len(labels)):
        suffix = '.'.join(labels[i:])
        if suffix in SERVERS[server]:
            return suffix, SERVERS[server][suffix]

def resolve(name):
    if name in answers:
        return answers[name]
    labels, server = name.split('.'), 'root'
    for i in range(len(labels) - 1, -1, -1):   # deepest known zone
        server = zones.get('.'.join(labels[i:]), server)
    kind, value = 'NS', None
    while kind == 'NS':
        zone, (kind, value) = ask(server, name)
        if kind == 'NS':                        # referral: go down
            zones[zone] = server = value
    answers[name] = resolve(value) if kind == 'CNAME' else value
    return answers[name]

for name in ['www.example.org', 'mail.example.org',
             'photos.example.net', 'www.example.org']:
    asked.clear()
    address = resolve(name)
    print(f'{name} -> {address}, queries: {len(asked)}')
    print('   ', ', '.join(asked) or 'answered from the cache')`,
            output: `www.example.org -> 198.51.100.7, queries: 6
    root, .org, ns.example.org, root, .net, ns.example.net
mail.example.org -> 203.0.113.25, queries: 1
    ns.example.org
photos.example.net -> 198.51.100.8, queries: 1
    ns.example.net
www.example.org -> 198.51.100.7, queries: 0
    answered from the cache`,
            explain: [
              'Each name server is a dictionary of records. `ask` counts one query and returns the record for the longest part of the name that the server knows, so the root answers anything ending in org with a referral to the .org servers.',
              '`resolve` starts at the deepest zone it already knows a server for, then follows referrals down until it gets an A or CNAME record; every referral is cached in `zones`.',
              'www.example.org is an alias for a name in another zone, so the first lookup needs 6 queries. Afterwards mail.example.org needs only 1 (the example.org server is cached), and the repeated lookup needs none.'
            ]
          },
          {
            t: 'example',
            title: 'Counting DNS queries',
            question: 'Using the servers in the code, a resolver with an empty cache looks up photos.example.net, then club.example.net, then mail.example.org. How many queries does it send, and how many would it send without any cache?',
            steps: [
              'photos.example.net: root (referral to the .net servers), .net (referral to ns.example.net), ns.example.net (the A record). 3 queries.',
              'club.example.net: the resolver has cached that ns.example.net is in charge of example.net, so it asks it directly. 1 query.',
              'mail.example.org: nothing about org is cached yet, so root, .org and ns.example.org. 3 queries.',
              'Without a cache each lookup starts at the root and needs 3 queries: 9 in all.'
            ],
            answer: '7 queries with caching against 9 without. With real traffic the saving is far bigger, because popular names are already cached and most lookups are answered at once.'
          },
          {
            t: 'p',
            text: '**HTTP: requests and responses.** With the address found and a TCP connection open, the browser speaks **HTTP** (HyperText Transfer Protocol). In HTTP/1.1 the messages are plain text. Each line ends with the two characters carriage return and line feed (bytes 13 and 10, written `\\r\\n`), and an empty line separates the headers from the body.'
          },
          {
            t: 'box',
            kind: 'definition',
            title: 'HTTP messages',
            text: [
              'A **request** starts with a request line, `METHOD path version`, such as `GET /club/news.html HTTP/1.1`. Header lines `Name: value` follow; `Host` is required, because one server may host many sites. Then an empty line and, for some methods, a body.',
              'A **response** starts with a status line such as `HTTP/1.1 200 OK`, then headers such as `Content-Type: text/html; charset=utf-8` and `Content-Length: 27` (the body size in **bytes**), then an empty line and the body.',
              'The main **methods**: GET fetches a resource, POST sends data (a form or an upload), PUT stores a resource, DELETE removes it, HEAD fetches only the headers.',
              'HTTP is **stateless**: each request is handled on its own. To remember a visitor (signed in, chosen settings), the server sends a **cookie** in a `Set-Cookie` header, and the browser returns it with every later request to that site.'
            ]
          },
          {
            t: 'table',
            caption: 'Status codes: the first digit gives the family (1 information, 2 success, 3 redirection, 4 client error, 5 server error)',
            head: ['Code', 'Family', 'Meaning'],
            rows: [
              ['200 OK', 'success', 'here is what you asked for'],
              [
                '301 Moved Permanently',
                'redirection',
                'it now lives at the URL in the Location header'
              ],
              ['304 Not Modified', 'redirection', 'your cached copy is still good'],
              [
                '400 Bad Request',
                'client error',
                'the request could not be understood'
              ],
              ['403 Forbidden', 'client error', 'you are not allowed to see this'],
              ['404 Not Found', 'client error', 'no such resource'],
              [
                '500 Internal Server Error',
                'server error',
                'the server program failed'
              ],
              [
                '503 Service Unavailable',
                'server error',
                'overloaded or down for maintenance'
              ]
            ]
          },
          {
            t: 'code',
            title: 'A tiny web server as a function',
            code: `PAGES = {'/': '<h1>Chess club</h1><p>Welcome!</p>',
         '/news': '<p>Café trip on Friday</p>'}
MOVED = {'/old-news': '/news'}
REASON = {200: 'OK', 301: 'Moved Permanently', 400: 'Bad Request',
          404: 'Not Found', 405: 'Method Not Allowed'}

def handle(request):
    """A web server as a function: request text in, response text out."""
    head, _, body = request.partition('\\r\\n\\r\\n')
    lines = head.split('\\r\\n')
    method, path, version = lines[0].split(' ')
    headers = dict(line.split(': ', 1) for line in lines[1:])
    status, page, extra = 200, PAGES.get(path, ''), {}
    if 'Host' not in headers:
        status, page = 400, ''
    elif method != 'GET':
        status, page = 405, ''
    elif path in MOVED:
        status, extra = 301, {'Location': MOVED[path]}
    elif path not in PAGES:
        status, page = 404, '<p>No such page</p>'
    data = page.encode('utf-8')
    out = [f'HTTP/1.1 {status} {REASON[status]}',
           'Content-Type: text/html; charset=utf-8',
           f'Content-Length: {len(data)}']
    out += [f'{k}: {v}' for k, v in extra.items()]
    return '\\r\\n'.join(out) + '\\r\\n\\r\\n' + page

req = 'GET /news HTTP/1.1\\r\\nHost: club.example.org\\r\\n\\r\\n'
print(handle(req).replace('\\r\\n', '\\n'))
print('the body has', len(PAGES['/news']), 'characters')
for first in ['GET /old-news', 'GET /photos', 'DELETE /news']:
    reply = handle(first + ' HTTP/1.1\\r\\nHost: club.example.org\\r\\n\\r\\n')
    print(first, '->', reply.split('\\r\\n')[0])
print('no Host ->', handle('GET / HTTP/1.1\\r\\n\\r\\n').split('\\r\\n')[0])`,
            output: `HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 27

<p>Café trip on Friday</p>
the body has 26 characters
GET /old-news -> HTTP/1.1 301 Moved Permanently
GET /photos -> HTTP/1.1 404 Not Found
DELETE /news -> HTTP/1.1 405 Method Not Allowed
no Host -> HTTP/1.1 400 Bad Request`,
            explain: [
              'The server splits the request at the first empty line (`\\r\\n\\r\\n`), reads the request line, and turns each header line into a dictionary entry.',
              'The checks run in order: a missing Host header is a 400, a method other than GET a 405, an old address a 301 with a Location header, and an unknown path a 404 with a short error page.',
              'Content-Length is counted on the UTF-8 bytes: the body has 26 characters, but é takes 2 bytes, so the length is 27. Counting characters instead would make the client stop one byte short.',
              'Real servers do exactly this, plus reading from files or databases, many connections at once and careful checks on everything that arrives.'
            ]
          },
          {
            t: 'check',
            q: 'Which status code would you expect when (a) you mistype the path of a page, (b) a site has moved its news page for good, (c) the server program crashes while building the page?',
            a: '(a) 404 Not Found, a client error, because the request names a resource that does not exist. (b) 301 Moved Permanently, with the new address in the Location header; the browser follows it automatically. (c) 500 Internal Server Error: the request was fine, but the server failed.'
          },
          {
            t: 'p',
            text: '**HTML: the page itself.** The body of a web response is usually **HTML** (HyperText Markup Language): text marked up with **tags** in angle brackets. `<p>` opens a paragraph and `</p>` closes it, and the pair with everything between them is an **element**. An opening tag can carry **attributes**, written name="value": a link is `<a href="/news">latest</a>` and a picture is `<img src="/photos/trip.png" alt="Our trip">`, where alt describes the picture for screen readers. A few elements such as img never have a closing tag.'
          },
          {
            t: 'p',
            text: 'Elements nest inside each other, so a page is a **tree**: html contains head and body; body contains headings, paragraphs, lists and so on. The browser **parses** the HTML into this tree, called the **Document Object Model (DOM)**, just as the lesson on compilers and interpreters parsed an expression into a tree. It then draws the tree, using **CSS** style sheets for layout, fonts and colours, and runs any **JavaScript**, which can change the tree while you watch.'
          },
          {
            t: 'code',
            title: 'Parse HTML into a tree',
            code: `import re

page = ('<html><head><title>Club news</title></head><body>'
        '<h1>News</h1><p>Read the <a href="/news">latest</a>.</p>'
        '<img src="/photos/trip.png" alt="Our trip"></body></html>')

VOID = {'img', 'br', 'hr', 'meta', 'link'}   # never have a closing tag
depth, fetch, links = 0, [], []
for tag, text in re.findall(r'<([^>]+)>|([^<]+)', page):
    if text:                                  # text between tags
        print('  ' * depth + repr(text))
    elif tag.startswith('/'):                 # closing tag: go up
        depth -= 1
    else:                                     # opening tag
        name = tag.split()[0]
        attrs = dict(re.findall(r'(\\w+)="([^"]*)"', tag))
        print('  ' * depth + name + (f' {attrs}' if attrs else ''))
        if 'src' in attrs:
            fetch.append(attrs['src'])
        if 'href' in attrs:
            links.append(attrs['href'])
        if name not in VOID:
            depth += 1
print('fetch straight away:', fetch)
print('links to follow on a click:', links)`,
            output: `html
  head
    title
      'Club news'
  body
    h1
      'News'
    p
      'Read the '
      a {'href': '/news'}
        'latest'
      '.'
    img {'src': '/photos/trip.png', 'alt': 'Our trip'}
fetch straight away: ['/photos/trip.png']
links to follow on a click: ['/news']`,
            explain: [
              'The regular expression is a **tokeniser**: each match is either a tag (the text between < and >) or a run of text between tags.',
              'An opening tag prints at the current depth and goes one level deeper; a closing tag comes back up. The indentation of the output is the tree.',
              'Attributes are pulled out as name="value" pairs. A `src` means the browser must fetch that file now to draw the page; an `href` is only followed when someone clicks. A real parser also copes with missing closing tags, comments and other untidy HTML.'
            ]
          },
          {
            t: 'note',
            text: 'If a page shows text typed by its visitors, such as comments on a club page, the server must **escape** it: & becomes &amp;, < becomes &lt;, > becomes &gt; and " becomes &quot;. Otherwise a visitor could type tags of their own, even a script, and every later reader\'s browser would run it. This attack is called cross-site scripting, and escaping is the standard defence.'
          },
          {
            t: 'p',
            text: '**Encoding text for transfer.** On the wire everything is bytes, so text must be **encoded**, and both sides must agree how. Three encodings appear in every page load. **UTF-8** turns characters into bytes; the `charset=utf-8` in Content-Type tells the browser to decode them the same way (decode with the wrong table and café shows up as cafÃ©). **Percent-encoding** squeezes any bytes into the few characters a URL allows. **Base64** carries arbitrary bytes, such as a photo attached to an email or a small image written straight into a page, through channels built for text.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Base64',
            text: [
              'Take the bytes 3 at a time: 3 × 8 = 24 bits.',
              'Cut the 24 bits into four 6-bit numbers, each from 0 to 63.',
              'Write each number as one character of the alphabet A–Z (0 to 25), a–z (26 to 51), 0–9 (52 to 61), + (62), / (63).',
              'If the last group has only 1 or 2 bytes, fill with zero bits, keep 2 or 3 characters and pad with = or == to make 4.',
              'Every 3 bytes become 4 characters, so Base64 text is a third larger than the data.'
            ]
          },
          {
            t: 'example',
            title: 'Base64 by hand',
            question: 'Encode the text Hi! and then the text Hi in Base64.',
            steps: [
              'The bytes of Hi! are 72, 105, 33: `01001000 01101001 00100001`.',
              'Regroup the 24 bits in sixes: `010010 000110 100100 100001` = 18, 6, 36, 33.',
              'Look them up: 18 → S and 6 → G (capitals, A = 0); 36 → 36 − 26 = 10 → k and 33 → 33 − 26 = 7 → h (small letters start at 26). So Hi! → SGkh.',
              'Hi has only two bytes, `01001000 01101001`. Add two zero bits to make 18: `010010 000110 100100` = 18, 6, 36 → S, G, k, and pad with one = to make four characters.'
            ],
            answer: 'Hi! → SGkh and Hi → SGk=. Base64 is an encoding, not encryption: anyone can turn it back.'
          },
          {
            t: 'code',
            title: 'Base64 by hand, checked against the base64 module',
            code: `import base64
import string

ALPHABET = (string.ascii_uppercase + string.ascii_lowercase
            + string.digits + '+/')

def b64(data):
    out = []
    for i in range(0, len(data), 3):
        chunk = data[i:i + 3]
        n = int.from_bytes(chunk + bytes(3 - len(chunk)), 'big')  # 24 bits
        chars = [ALPHABET[(n >> s) & 63] for s in (18, 12, 6, 0)]
        keep = len(chunk) + 1               # 3 bytes -> 4, 2 -> 3, 1 -> 2
        out.append(''.join(chars[:keep]) + '=' * (4 - keep))
    return ''.join(out)

for text in ['Hi!', 'Hi', 'café']:
    data = text.encode('utf-8')
    same = b64(data) == base64.b64encode(data).decode('ascii')
    print(f'{text!r:7}{str(list(data)):24}-> {b64(data):9}',
          'module agrees:', same)
print('decoded:', base64.b64decode('Q2x1YiBuZXdz').decode('utf-8'))`,
            output: `'Hi!'  [72, 105, 33]           -> SGkh      module agrees: True
'Hi'   [72, 105]               -> SGk=      module agrees: True
'café' [99, 97, 102, 195, 169] -> Y2Fmw6k=  module agrees: True
decoded: Club news`,
            explain: [
              '`int.from_bytes(..., \'big\')` joins 3 bytes into one 24-bit number; a short last group is filled with zero bytes first.',
              '`(n >> s) & 63` picks out 6 bits at a time: shifting right by 18, 12, 6 and 0 places brings each group to the bottom, and `& 63` (binary 111111) keeps just those 6 bits.',
              'café is 5 bytes in UTF-8 (é takes two), so the last group has 2 bytes and gets one =. The hand-made encoder agrees with the module every time.'
            ]
          },
          {
            t: 'p',
            text: 'Finally, **HTTPS** is ordinary HTTP sent inside an encrypted channel (TLS) on port 443. Anyone between you and the server, such as another user of a café\'s Wi-Fi, sees only scrambled bytes, and a **certificate** proves the server really owns its name. How that works, from keys to signatures, is the cryptography unit. Newer versions of HTTP (HTTP/2 and HTTP/3) send the same requests and responses in a compact binary form, and HTTP/3 runs over UDP, but the ideas of this lesson are unchanged.'
          }
        ],
        practice: [
          {
            q: 'Split the URL http://library.example.org/search?q=binary+trees&lang=en#results into scheme, host, port, path, query and fragment. Which parts appear in the HTTP request the browser sends?',
            a: 'Scheme http; host library.example.org; port 80 (not written, so the default for http); path /search; query q=binary+trees&lang=en (two settings; in form data + stands for a space, so q is "binary trees"); fragment results. The request line is GET /search?q=binary+trees&lang=en HTTP/1.1 and the host goes in the header Host: library.example.org. The fragment is never sent: the browser uses it to jump to the part of the page marked results.'
          },
          {
            q: 'Encode the text Cat in Base64 by hand. How long is the Base64 form of a 600 kB photo?',
            a: 'The bytes are C = 67, a = 97, t = 116: 01000011 01100001 01110100. In sixes: 010000 110110 000101 110100 = 16, 54, 5, 52. 16 → Q; 54 is a digit (54 − 52 = 2) → 2; 5 → F; 52 → 0. So Cat → Q2F0. Every 3 bytes become 4 characters, so 600 kB becomes 600 × 4 ÷ 3 = 800 kB of text.'
          },
          {
            q: 'A server sends the body <p>Größe</p>. How many characters is it, and what should Content-Length say? How is Größe written in a URL?',
            a: 'It has 12 characters: 3 for <p>, 5 for Größe and 4 for </p>. In UTF-8, ö (C3 B6) and ß (C3 9F) take 2 bytes each and the others 1, so the body is 14 bytes and Content-Length: 14. In a URL each non-ASCII byte is percent-encoded: Gr%C3%B6%C3%9Fe.'
          },
          {
            q: 'Explain why the DNS is split into a hierarchy of root, top-level domain and authoritative servers, rather than one big list on one computer. What does the TTL on a record control?',
            a: 'One list would have to be updated by every organisation in the world and answer every lookup on the internet, so it would be overloaded, slow for faraway users and a single point of failure. In the hierarchy each level only delegates to the next, so each organisation runs and updates its own small part, and the root servers only need to know the top-level domains. Caching at resolvers means even the root is rarely asked. The TTL says how many seconds a resolver may keep and reuse a record: a long TTL means fewer queries, a short one means changes (such as moving to a new address) are seen sooner.'
          }
        ],
        exercises: [
          {
            task: 'Write `parse_url(url)` that returns the host, the port and the path of a URL, using the default port (80 for http, 443 for https) when none is written and / when the path is empty. Ignore any query or fragment. For each test URL print a line like `host=library.example.org port=80 path=/search`.',
            starter: `def parse_url(url):
    # Split off the scheme, drop the fragment and the query,
    # then separate host:port from the path.
    return 'host', 0, '/'

for url in ['http://library.example.org/search?q=trees#results',
            'https://www.example.org:8443/club/',
            'https://example.net']:
    host, port, path = parse_url(url)
    print(f'host={host} port={port} path={path}')`,
            hint: 'Use `url.split(\'://\', 1)` for the scheme, then `partition(\'#\')`, `partition(\'?\')` and `partition(\'/\')` in turn; the last gives host:port and the rest of the path (put the / back).',
            solution: `def parse_url(url):
    scheme, rest = url.split('://', 1)
    rest = rest.partition('#')[0].partition('?')[0]
    hostport, slash, path = rest.partition('/')
    host, _, port = hostport.partition(':')
    port = int(port) if port else {'http': 80, 'https': 443}[scheme]
    return host, port, (slash + path) or '/'

for url in ['http://library.example.org/search?q=trees#results',
            'https://www.example.org:8443/club/',
            'https://example.net']:
    host, port, path = parse_url(url)
    print(f'host={host} port={port} path={path}')`,
            output: `host=library.example.org port=80 path=/search
host=www.example.org port=8443 path=/club/
host=example.net port=443 path=/`
          },
          {
            task: 'Write `escape_html(text)` that makes visitor text safe to place in a page: replace & with `&amp;`, < with `&lt;`, > with `&gt;` and " with `&quot;`. Print the escaped form of each test string, one per line.',
            starter: `def escape_html(text):
    # Replace the four special characters. Does the order matter?
    return text

tests = ['Tom & Sam', '<b>bold?</b>', 'say "hi" & wave',
         '<script>run()</script>']
for t in tests:
    print(escape_html(t))`,
            hint: 'Use `text.replace(...)` four times, and replace & first: if you turn < into &lt; and then replace &, the & of &lt; becomes &amp;lt;.',
            solution: `def escape_html(text):
    text = text.replace('&', '&amp;')
    text = text.replace('<', '&lt;').replace('>', '&gt;')
    return text.replace('"', '&quot;')

tests = ['Tom & Sam', '<b>bold?</b>', 'say "hi" & wave',
         '<script>run()</script>']
for t in tests:
    print(escape_html(t))`,
            output: `Tom &amp; Sam
&lt;b&gt;bold?&lt;/b&gt;
say &quot;hi&quot; &amp; wave
&lt;script&gt;run()&lt;/script&gt;`
          },
          {
            task: 'Write a Base64 **decoder** `unb64(text)` by hand: look up each character\'s value (0 to 63) in the alphabet, join each group of 4 values into a 24-bit number, split it into 3 bytes, and drop one byte for each = of padding. Decode the test strings to UTF-8 text and print each as `SGkh -> Hi!`, then print `module agrees: True` if `base64.b64decode` gives the same bytes for all of them.',
            starter: `import base64
import string

ALPHABET = (string.ascii_uppercase + string.ascii_lowercase
            + string.digits + '+/')

def unb64(text):
    out = bytearray()
    # Work through the text 4 characters at a time.
    return bytes(out)

tests = ['SGkh', 'Q2x1YiBuZXdz', 'Y2Fmw6k=', 'SGk=']
for t in tests:
    print(t, '->', unb64(t).decode('utf-8'))`,
            hint: 'For each group `g = text[i:i + 4]`, count `pad = g.count(\'=\')`, treat each = as value 0, build `n = (v0 << 18) | (v1 << 12) | (v2 << 6) | v3`, then take `n.to_bytes(3, \'big\')[:3 - pad]`.',
            solution: `import base64
import string

ALPHABET = (string.ascii_uppercase + string.ascii_lowercase
            + string.digits + '+/')

def unb64(text):
    out = bytearray()
    for i in range(0, len(text), 4):
        g = text[i:i + 4]
        pad = g.count('=')
        n = 0
        for ch in g:
            n = (n << 6) | (0 if ch == '=' else ALPHABET.index(ch))
        out += n.to_bytes(3, 'big')[:3 - pad]
    return bytes(out)

tests = ['SGkh', 'Q2x1YiBuZXdz', 'Y2Fmw6k=', 'SGk=']
for t in tests:
    print(t, '->', unb64(t).decode('utf-8'))
same = all(unb64(t) == base64.b64decode(t) for t in tests)
print('module agrees:', same)`,
            output: `SGkh -> Hi!
Q2x1YiBuZXdz -> Club news
Y2Fmw6k= -> café
SGk= -> Hi
module agrees: True`
          }
        ]
      },
      {
        id: 'cs-error-detection',
        title: 'Detecting and correcting errors',
        summary: 'Model noise as random bit flips, detect errors with parity bits, checksums and CRCs, correct a flipped bit with a Hamming code, and judge each scheme by what it catches and how many extra bits it needs.',
        blocks: [
          {
            t: 'p',
            text: 'Every link in the last two lessons is physical: electricity in copper, light in fibre, radio waves in the air. Signals fade and pick up **noise** from motors, lightning and neighbouring Wi-Fi, and now and then the receiver decides that a 0 was a 1. Storage suffers too: a scratched disc, a worn flash cell or a cosmic ray striking a memory chip can flip a bit.'
          },
          {
            t: 'p',
            text: 'One flipped bit turns the letter a (`01100001`) into c (`01100011`) or one machine instruction into another. This lesson adds a few carefully chosen extra bits, called **redundancy**, so that the receiver can tell that something went wrong and, with cleverer codes, fix it.'
          },
          {
            t: 'box',
            kind: 'model',
            title: 'The binary symmetric channel',
            text: [
              'Each bit is flipped independently with the same small probability p, the **bit error rate**. A good fibre link might have p ≈ 10⁻¹², a weak radio link 10⁻⁴ or worse (illustrative figures).',
              'In a block of n bits, the expected number of flips is np, and the chance that **no** bit flips is `(1 − p)ⁿ ≈ e^(−np)` when p is small.',
              'The number of flips K follows the binomial distribution: `P(K = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ` (see Probability basics in the Learn tab).'
            ]
          },
          {
            t: 'p',
            text: 'Even tiny error rates add up. With p = 10⁻⁶, a 1500-byte packet (12 000 bits) arrives perfect with probability `(1 − 10⁻⁶)¹²⁰⁰⁰ ≈ e^(−0.012) ≈ 0.988`, so about 1 packet in 84 is damaged. A 1 Gbit/s link with p = 10⁻¹² still carries 86 400 × 10⁹ bits a day, so it expects about 86 flipped bits every day.'
          },
          {
            t: 'code',
            title: 'A noisy channel',
            code: `import random

def to_bits(text):
    return [int(b) for byte in text.encode('ascii') for b in f'{byte:08b}']

def from_bits(bits):
    data = bytes(int(''.join(map(str, bits[i:i + 8])), 2)
                 for i in range(0, len(bits), 8))
    return data.decode('ascii', errors='replace')

def noisy(bits, p):
    """Binary symmetric channel: flip each bit with probability p."""
    return [b ^ 1 if random.random() < p else b for b in bits]

random.seed(1)
msg = 'meet at the library at noon'
bits = to_bits(msg)
n, p = len(bits), 0.01
got = noisy(bits, p)
print(n, 'bits sent,', sum(a != b for a, b in zip(bits, got)), 'flipped')
print('received:', repr(from_bits(got)))
print(f'expected flips n*p = {n * p:.2f}')
print(f'P(no flips) = (1-p)^n = {(1 - p) ** n:.3f}')

tries = [noisy(bits, p) for _ in range(1000)]
ok = sum(t == bits for t in tries)
print(f'perfect copies in 1000 tries: {ok} ({ok / 1000:.3f})')`,
            output: `216 bits sent, 3 flipped
received: 'maet at the0library at0noon'
expected flips n*p = 2.16
P(no flips) = (1-p)^n = 0.114
perfect copies in 1000 tries: 119 (0.119)`,
            explain: [
              '`b ^ 1` flips a bit (XOR with 1, from the lesson on Boolean logic). Each bit gets its own random draw, so the flips are independent, as the model says.',
              'Three flips turned e into a and two spaces into 0: a space is `00100000` and the digit 0 is `00110000`, one bit apart.',
              'The repeated trials check the formula: about 12% of the copies arrive untouched, close to (1 − p)ⁿ ≈ 0.114.'
            ]
          },
          {
            t: 'chart',
            chart: {
              title: 'Chance that a block of n bits is damaged: 1 − (1 − p)ⁿ',
              xlabel: 'block length n (bits)',
              ylabel: 'probability of at least one flip',
              series: [
                {
                  kind: 'line',
                  x: [0, 250, 500, 750, 1000, 1250, 1500, 1750, 2000, 2250, 2500, 2750, 3000, 3250, 3500, 3750, 4000, 4250, 4500, 4750, 5000],
                  y: [0, 0.2213, 0.3936, 0.5278, 0.6323, 0.7137, 0.777, 0.8264, 0.8648, 0.8947, 0.918, 0.9362, 0.9503, 0.9613, 0.9699, 0.9765, 0.9817, 0.9858, 0.9889, 0.9914, 0.9933],
                  label: 'p = 0.001'
                },
                {
                  kind: 'line',
                  x: [0, 250, 500, 750, 1000, 1250, 1500, 1750, 2000, 2250, 2500, 2750, 3000, 3250, 3500, 3750, 4000, 4250, 4500, 4750, 5000],
                  y: [0, 0.0247, 0.0488, 0.0723, 0.0952, 0.1175, 0.1393, 0.1606, 0.1813, 0.2015, 0.2212, 0.2404, 0.2592, 0.2775, 0.2953, 0.3127, 0.3297, 0.3462, 0.3624, 0.3781, 0.3935],
                  label: 'p = 0.0001'
                }
              ]
            }
          },
          {
            t: 'p',
            text: 'There are two ways to respond. **Detect and resend**: notice the damage, throw the block away and ask again, as TCP does (the lesson on packets, addresses and routing). **Forward error correction**: repair the damage at the receiver. Correction is needed when asking again is impossible or too slow: a space probe hours away, a live broadcast, or data read back from a disc whose original is gone.'
          },
          {
            t: 'p',
            text: 'The simplest correcting code sends every bit three times, 0 as 000 and 1 as 111, and the receiver takes a majority vote, so 010 is read as 0. One flip in a triple is repaired, but two or three win the vote. With p = 0.1 a decoded bit is wrong with probability `3p²(1 − p) + p³ = 0.028`, down from 0.1. But the **rate** (data bits ÷ bits sent) is only 1/3. The rest of this lesson finds far cheaper schemes.'
          },
          {
            t: 'p',
            text: '**Parity.** The cheapest check of all is one extra bit. With **even parity** the sender adds a bit that makes the total number of 1s even. That bit is just the XOR of all the data bits, since XOR is 1 exactly when an odd number of its inputs are 1.'
          },
          {
            t: 'box',
            kind: 'rule',
            title: 'What a parity bit detects',
            text: [
              'The receiver XORs all the bits it got, parity bit included: 0 means "looks fine", 1 means "error".',
              'Any odd number of flips makes the count of 1s odd, so it is **detected**. Any even number leaves it even, so it is **missed**, and the check cannot say **which** bit flipped.',
              'With p = 10⁻³ on a byte, some error happens with probability about 8 × 10⁻³, but an undetected double error only about C(8, 2)p² = 28 × 10⁻⁶.'
            ]
          },
          {
            t: 'code',
            title: 'Parity: one flip caught, two slip through',
            code: `from functools import reduce
from operator import xor

def parity(bits):
    return reduce(xor, bits, 0)          # 1 if the number of 1s is odd

word = [1, 0, 0, 0, 0, 1, 1]             # 'C' in 7-bit ASCII
word.append(parity(word))                # even parity: now four 1s
print('sent        ', word, 'check', parity(word))
word[2] ^= 1
print('1 bit wrong ', word, 'check', parity(word))
word[5] ^= 1
print('2 bits wrong', word, 'check', parity(word))

# Two-dimensional parity: a parity bit for every row and column
grid = [[1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 0, 1]]
rows = [parity(r) for r in grid]
cols = [parity(c) for c in zip(*grid)]
grid[1][2] ^= 1                          # noise flips one bit
bad_r = [i for i, r in enumerate(grid) if parity(r) != rows[i]]
bad_c = [j for j, c in enumerate(zip(*grid)) if parity(c) != cols[j]]
print('failed checks: row', bad_r, 'column', bad_c)`,
            output: `sent         [1, 0, 0, 0, 0, 1, 1, 1] check 0
1 bit wrong  [1, 0, 1, 0, 0, 1, 1, 1] check 1
2 bits wrong [1, 0, 1, 0, 0, 0, 1, 1] check 0
failed checks: row [1] column [2]`,
            explain: [
              '`reduce(xor, bits, 0)` XORs the bits one after another. C = 1000011 has three 1s, so its parity bit is 1. One flip makes the check 1 (caught); a second flip makes it 0 again, and the damaged word passes.',
              'In the grid, one flip upsets exactly one row check and one column check. They cross at row 1, column 2 (counting from 0), so the receiver knows which bit to flip back: a first taste of **correction**.'
            ]
          },
          {
            t: 'p',
            text: '**Checksums.** For a whole packet we want more than one bit of protection. A **checksum** adds up the data in some way and sends the total along; the receiver recomputes it and compares. The IPv4, UDP and TCP headers of the first lesson all carry the 16-bit **Internet checksum**. It adds the data as 16-bit numbers using **ones\' complement** addition: a carry out of the top bit is not thrown away but added back in at the bottom (the **end-around carry**).'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'The Internet checksum',
            text: [
              '1. Split the data into 16-bit words (add a zero byte if the length is odd).',
              '2. Add the words. Whenever the total needs a 17th bit, remove that carry and add 1 at the bottom: `s = (s AND 0xFFFF) + (s >> 16)`.',
              '3. The checksum is the total with every bit flipped (NOT), which is `0xFFFF − s`.',
              '4. The receiver adds all the words **and** the checksum the same way. A total of 0xFFFF (sixteen 1s) means no error was detected.'
            ]
          },
          {
            t: 'example',
            title: 'An Internet checksum by hand',
            question: 'Find the Internet checksum of the three words 0x8000, 0x9000 and 0x1234, and show the receiver\'s check.',
            steps: [
              '0x8000 + 0x9000 = 0x11000, which needs 17 bits. Remove the carry (0x10000) and add 1: 0x1000 + 1 = 0x1001.',
              '0x1001 + 0x1234 = 0x2235, no carry.',
              'Flip every bit. In hex each digit d becomes F − d: 2 → D, 2 → D, 3 → C, 5 → A. The checksum is 0xDDCA.',
              'Receiver: the data words again add up to 0x2235, and 0x2235 + 0xDDCA = 0xFFFF ✓.'
            ],
            answer: 'The checksum is 0xDDCA. A number plus its bitwise NOT is always all ones, which is why the receiver\'s total must be 0xFFFF.'
          },
          {
            t: 'code',
            title: 'The Internet checksum, and what it misses',
            code: `def ones_sum(data):
    """16-bit ones' complement sum of the data."""
    if len(data) % 2:
        data += b'\\x00'                      # pad to whole 16-bit words
    s = 0
    for i in range(0, len(data), 2):
        s += (data[i] << 8) | data[i + 1]    # next 16-bit word
        s = (s & 0xFFFF) + (s >> 16)         # end-around carry
    return s

def verdict(data):
    total = ones_sum(data)
    return f'total 0x{total:04X} -> ' + ('ok' if total == 0xFFFF else 'ERROR')

msg = 'see you at 5'.encode('utf-8')
check = 0xFFFF - ones_sum(msg)
sent = msg + check.to_bytes(2, 'big')
print(f'checksum 0x{check:04X}')
print('as sent          ', verdict(sent))
bad = bytearray(sent)
bad[4] ^= 0b100                              # one bit flipped
print('one bit flipped  ', verdict(bytes(bad)))
swapped = sent[2:4] + sent[0:2] + sent[4:]   # two words swapped
print('two words swapped', verdict(swapped))
two = bytearray(sent)
two[1] -= 1                                  # e becomes d ...
two[3] += 1                                  # ... and a space becomes !
print('+1 here, -1 there', verdict(bytes(two)))`,
            output: `checksum 0xB740
as sent           total 0xFFFF -> ok
one bit flipped   total 0x0400 -> ERROR
two words swapped total 0xFFFF -> ok
+1 here, -1 there total 0xFFFF -> ok`,
            explain: [
              '`(data[i] << 8) | data[i + 1]` joins two bytes into one 16-bit word, high byte first, as network headers do.',
              'One flipped bit changes the total and is caught. But addition ignores order, so swapped words give the same total, and an error of +1 in one word and −1 in another cancels out: both damaged messages pass as ok. The Internet checksum is quick to compute, but these blind spots are why links also use a stronger check.'
            ]
          },
          {
            t: 'p',
            text: '**Cyclic redundancy checks.** A **CRC** is the check on every Ethernet and Wi-Fi frame, and inside zip and PNG files. Read a string of bits as the coefficients of a polynomial: 1101 is `x³ + x² + 1`. Do arithmetic on the coefficients modulo 2, so 1 + 1 = 0: adding and subtracting are both XOR, and nothing ever carries. Sender and receiver agree on a **generator polynomial** G of degree r. The CRC is the remainder when the message, followed by r zeros, is divided by G.'
          },
          {
            t: 'box',
            kind: 'method',
            title: 'Computing a CRC by long division',
            text: [
              '1. Write the generator as bits: x³ + x + 1 is 1011, so r = 3. Append r zeros to the message.',
              '2. Find the leftmost 1. Line up the generator under it and XOR it in.',
              '3. Repeat step 2 until the leftmost 1 is among the last r positions.',
              '4. The last r bits are the **CRC**. Send the message followed by the CRC. The receiver divides the whole frame by G and accepts it if the remainder is 0.'
            ]
          },
          {
            t: 'example',
            title: 'A CRC by hand',
            question: 'Find the CRC of the message 100100 with the generator 1011, and check that the frame divides exactly.',
            steps: [
              'Append 3 zeros: 100100000. Counting positions from 1 at the left, the leftmost 1 is at position 1: 1001 ⊕ 1011 = 0010, giving 001000000.',
              'Leftmost 1 at position 3: 1000 ⊕ 1011 = 0011, giving 000011000.',
              'Leftmost 1 at position 5: 1100 ⊕ 1011 = 0111, giving 000001110.',
              'Leftmost 1 at position 6: 1110 ⊕ 1011 = 0101, giving 000000101. The leftmost 1 is now in the last 3 places, so stop: the remainder is 101.',
              'The frame is 100100 followed by 101: 100100101. Dividing it by 1011 in the same way leaves 000.'
            ],
            answer: 'CRC = 101, frame = 100100101. Appending the remainder in place of the zeros subtracts it (XOR is its own inverse), which makes the frame an exact multiple of G.'
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'What a CRC catches',
            text: [
              'Let the sent frame be T(x), a multiple of G(x). Noise flips the bits marked by an **error pattern** E(x), so the receiver gets T + E. The remainder of T + E is the remainder of E, so the error is **missed only if G(x) divides E(x)**.',
              'One flipped bit: E = xⁱ. A generator with at least two terms never divides xⁱ, so every single-bit error is caught.',
              'A **burst** confined to b ≤ r neighbouring bits: E = xⁱB(x) with B of degree below r. G has a constant term, so it shares no factor with xⁱ, and it cannot divide the smaller B: caught.',
              'If x + 1 is a factor of G, every odd number of flips is caught. The 32-bit CRC used on Ethernet passes a randomly garbled frame with probability only 2⁻³², about 1 in 4.3 billion.'
            ]
          },
          {
            t: 'check',
            q: 'What does a CRC with the generator 11 (that is, x + 1, so r = 1) compute? Which earlier check is it?',
            a: 'The remainder on dividing a polynomial by x + 1 is its value at x = 1, which modulo 2 is the XOR of all its bits. So the CRC with generator 11 is exactly a parity bit. It catches every odd number of flips and misses every even number, as in the parity box.'
          },
          {
            t: 'code',
            title: 'A CRC by XOR long division, put to the test',
            code: `from itertools import combinations

def remainder(bits, gen):
    """Binary long division by gen with XOR; returns the last r bits."""
    work = [int(b) for b in bits]
    r = len(gen) - 1
    for i in range(len(work) - r):
        if work[i]:                              # leftmost 1: subtract G
            for j, g in enumerate(gen):
                work[i + j] ^= int(g)
    return ''.join(map(str, work[-r:]))

gen = '1011'                                     # x^3 + x + 1
print('worked example:', remainder('100100' + '000', gen))
msg = '11010011101100'
frame = msg + remainder(msg + '000', gen)
print('frame', frame, 'remainder', remainder(frame, gen))

def caught(errors):
    found = 0
    for e in errors:                             # flip the bits in e
        bad = ''.join(str(int(b) ^ (i in e)) for i, b in enumerate(frame))
        found += remainder(bad, gen) != '000'
    return f'{found} of {len(errors)}'

n = len(frame)
print('single flips caught:', caught([{i} for i in range(n)]))
bursts = [set(range(i, i + k)) for k in (2, 3) for i in range(n - k + 1)]
print('bursts of 2 or 3 caught:', caught(bursts))
pairs = [set(c) for c in combinations(range(n), 2)]
print('any two flips caught:', caught(pairs))`,
            output: `worked example: 101
frame 11010011101100100 remainder 000
single flips caught: 17 of 17
bursts of 2 or 3 caught: 31 of 31
any two flips caught: 123 of 136`,
            explain: [
              '`remainder` XORs the generator in under each leftmost 1, and agrees with the worked example (101).',
              '`caught` damages the frame with each error pattern and counts non-zero remainders: all 17 single flips and all 31 short bursts are caught, as the theorem promises.',
              '13 of the 136 two-bit errors slip through: exactly the pairs 7 or 14 positions apart, because x³ + x + 1 divides x⁷ + 1. Real CRCs use generators with a huge such period, so this cannot happen inside one frame.'
            ]
          },
          {
            t: 'code',
            title: 'CRC-32, the check on every Ethernet frame',
            code: `import zlib

def crc32(data):
    """CRC-32 as used by Ethernet, Wi-Fi, zip and PNG, bit by bit."""
    crc = 0xFFFFFFFF
    for byte in data:
        crc ^= byte
        for _ in range(8):
            crc = (crc >> 1) ^ (0xEDB88320 if crc & 1 else 0)
    return crc ^ 0xFFFFFFFF

for text in ['see you at 5', 'see you at 4', 'ees you at 5']:
    data = text.encode('utf-8')
    print(f'{text}: {crc32(data):08x}   zlib says {zlib.crc32(data):08x}')
diff = crc32(b'see you at 5') ^ crc32(b'see you at 4')
print('bits that differ between the first two:', bin(diff).count('1'))`,
            output: `see you at 5: fb27572c   zlib says fb27572c
see you at 4: 8c2067ba   zlib says 8c2067ba
ees you at 5: 32b2ee9f   zlib says 32b2ee9f
bits that differ between the first two: 15`,
            explain: [
              'This is the same long division, done 1 bit at a time as each byte arrives. 0xEDB88320 holds the coefficients of the degree-32 generator in reverse order, because Ethernet sends the lowest bit of each byte first.',
              'Starting the register at all ones makes leading zero bytes count (plain division would ignore them), and the final flip is part of the standard. The answers match `zlib.crc32` exactly.',
              'Changing one character changes about half of the 32 bits, and swapping two letters, which fooled the Internet checksum, is caught too.'
            ]
          },
          {
            t: 'p',
            text: '**Hamming codes: correcting a flipped bit.** Around 1950 Richard Hamming, tired of computer jobs that were abandoned whenever the machine detected an error, found how to locate the bad bit as well as detect it. The trick is to place parity bits so that the pattern of failed checks spells out, in binary, the position of the error (the lesson on binary).'
          },
          {
            t: 'p',
            text: 'In **Hamming(7,4)**, 4 data bits travel in a 7-bit **codeword**. Number the positions 1 to 7. Parity bits sit at the powers of two, positions 1, 2 and 4, and the data bits d₁ to d₄ fill positions 3, 5, 6 and 7. The parity bit at position 1 checks every position whose binary number ends in 1; position 2 checks those whose middle bit is 1; position 4 those whose top bit is 1. Each uses even parity.'
          },
          {
            t: 'table',
            caption: 'Hamming(7,4): each position is checked by the parity bits matching the 1s in its binary number',
            head: ['Position', '1', '2', '3', '4', '5', '6', '7'],
            rows: [
              ['Binary', '001', '010', '011', '100', '101', '110', '111'],
              ['Holds', 'p₁', 'p₂', 'd₁', 'p₄', 'd₂', 'd₃', 'd₄'],
              ['Checked by p₁', '✓', '', '✓', '', '✓', '', '✓'],
              ['Checked by p₂', '', '✓', '✓', '', '', '✓', '✓'],
              ['Checked by p₄', '', '', '', '✓', '✓', '✓', '✓']
            ]
          },
          {
            t: 'p',
            text: 'The receiver recomputes the three checks and writes 1 for each that fails. Read as a binary number s₄s₂s₁, this **syndrome** is the position of the flipped bit, or 0 if all is well. Why: a flip at position j upsets exactly the checks whose bits are 1 in the binary form of j. A flip at position 6 = 110 upsets the checks of p₄ and p₂ but not p₁.'
          },
          {
            t: 'example',
            title: 'Encode, damage and repair',
            question: 'Encode the data 1011 with Hamming(7,4). Noise flips position 6. Show how the receiver finds and repairs it.',
            steps: [
              'Place the data: position 3 = 1, 5 = 0, 6 = 1, 7 = 1. Then p₁ = 1 ⊕ 0 ⊕ 1 = 0 (positions 3, 5, 7), p₂ = 1 ⊕ 1 ⊕ 1 = 1 (positions 3, 6, 7) and p₄ = 0 ⊕ 1 ⊕ 1 = 0 (positions 5, 6, 7). The codeword is 0110011.',
              'Position 6 flips, and 0110001 arrives. Check 1 (positions 1, 3, 5, 7): 0 ⊕ 1 ⊕ 0 ⊕ 1 = 0, passes. Check 2 (positions 2, 3, 6, 7): 1 ⊕ 1 ⊕ 0 ⊕ 1 = 1, fails. Check 4 (positions 4, 5, 6, 7): 0 ⊕ 0 ⊕ 0 ⊕ 1 = 1, fails.',
              'The syndrome s₄s₂s₁ = 110 in binary = 6. Flip position 6 back: 0110011, and read the data from positions 3, 5, 6, 7: 1011.'
            ],
            answer: 'The codeword is 0110011; the syndrome 6 points straight at the damaged bit, and the data 1011 is recovered exactly.'
          },
          {
            t: 'code',
            title: 'Hamming(7,4): encode, flip, correct',
            code: `def encode(d):
    """Hamming(7,4): data bits go to positions 3, 5, 6, 7."""
    c = [0] * 8                          # c[1]..c[7]; c[0] unused
    c[3], c[5], c[6], c[7] = d
    for p in (1, 2, 4):                  # p checks every position i
        c[p] = sum(c[i] for i in range(1, 8) if i & p) % 2
    return c[1:]

def decode(word):
    c = [0] + list(word)
    syndrome = 0
    for p in (1, 2, 4):
        if sum(c[i] for i in range(1, 8) if i & p) % 2:
            syndrome += p                # this check failed
    if syndrome:
        c[syndrome] ^= 1                 # the syndrome is the position
    return [c[3], c[5], c[6], c[7]], syndrome

s = lambda bits: ''.join(map(str, bits))
data = [1, 0, 1, 1]
word = encode(data)
print('data', s(data), '-> codeword', s(word))
for flips in [[1], [2], [3], [4], [5], [6], [7], [1, 2]]:
    bad = word.copy()
    for pos in flips:
        bad[pos - 1] ^= 1
    fixed, syn = decode(bad)
    verdict = 'ok' if fixed == data else 'WRONG'
    print(f'flip {flips}: {s(bad)} syndrome {syn:03b} -> {s(fixed)} {verdict}')`,
            output: `data 1011 -> codeword 0110011
flip [1]: 1110011 syndrome 001 -> 1011 ok
flip [2]: 0010011 syndrome 010 -> 1011 ok
flip [3]: 0100011 syndrome 011 -> 1011 ok
flip [4]: 0111011 syndrome 100 -> 1011 ok
flip [5]: 0110111 syndrome 101 -> 1011 ok
flip [6]: 0110001 syndrome 110 -> 1011 ok
flip [7]: 0110010 syndrome 111 -> 1011 ok
flip [1, 2]: 1010011 syndrome 011 -> 0011 WRONG`,
            explain: [
              '`i & p` is non-zero exactly when position i has the bit for p in its binary form: the table above in one expression. `c[p]` is still 0 when it is computed, so including it changes nothing.',
              'All seven single flips give a syndrome equal to the flipped position, and the data comes back correct.',
              'Two flips (positions 1 and 2) give syndrome 011 = 3, so the decoder "corrects" position 3, a good bit, and returns wrong data. Hamming(7,4) is built for at most one error per block.'
            ]
          },
          {
            t: 'box',
            kind: 'theorem',
            title: 'Hamming distance and what a code can do',
            text: [
              'The **Hamming distance** between two words is the number of positions where they differ. The **minimum distance** d of a code is the smallest distance between two different codewords.',
              'A code can **detect** up to d − 1 flipped bits, or **correct** up to ⌊(d − 1)/2⌋ of them by decoding each received word to the nearest codeword.',
              'Why: after t ≤ ⌊(d − 1)/2⌋ flips the received word is t from the codeword sent but at least d − t > t from any other (the triangle inequality), so the nearest codeword is the right one.',
              'Parity codes have d = 2 (detect 1). Triple repetition and Hamming(7,4) have d = 3 (correct 1). Adding one overall parity bit to Hamming(7,4) gives d = 4, which corrects one error and detects two: the **SECDED** codes used in error-correcting computer memory.'
            ]
          },
          {
            t: 'p',
            text: 'Hamming codes form a family: r parity bits protect 2ʳ − 1 − r data bits, giving (7,4), (15,11), (31,26) and so on, with rates rising towards 1. The chart compares sending 4 data bits as they are, with triple repetition (12 bits) and with Hamming(7,4) (7 bits). At p = 0.01 the chance of wrong data is about 3.9% uncoded, 0.12% with repetition and 0.20% with Hamming: nearly the protection of repetition for little more than half the bits.'
          },
          {
            t: 'chart',
            chart: {
              title: 'Chance that 4 data bits are decoded wrongly',
              xlabel: 'bit error rate p',
              ylabel: 'probability of wrong data',
              series: [
                {
                  kind: 'line',
                  x: [0, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04, 0.045, 0.05, 0.055, 0.06, 0.065, 0.07, 0.075, 0.08, 0.085, 0.09, 0.095, 0.1, 0.105, 0.11, 0.115, 0.12, 0.125, 0.13, 0.135, 0.14, 0.145, 0.15, 0.155, 0.16, 0.165, 0.17, 0.175, 0.18, 0.185, 0.19, 0.195, 0.2],
                  y: [0, 0.0199, 0.0394, 0.0587, 0.0776, 0.0963, 0.1147, 0.1328, 0.1507, 0.1682, 0.1855, 0.2025, 0.2193, 0.2357, 0.2519, 0.2679, 0.2836, 0.2991, 0.3143, 0.3292, 0.3439, 0.3584, 0.3726, 0.3866, 0.4003, 0.4138, 0.4271, 0.4402, 0.453, 0.4656, 0.478, 0.4902, 0.5021, 0.5139, 0.5254, 0.5367, 0.5479, 0.5588, 0.5695, 0.5801, 0.5904],
                  label: 'no code (4 bits)'
                },
                {
                  kind: 'line',
                  x: [0, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04, 0.045, 0.05, 0.055, 0.06, 0.065, 0.07, 0.075, 0.08, 0.085, 0.09, 0.095, 0.1, 0.105, 0.11, 0.115, 0.12, 0.125, 0.13, 0.135, 0.14, 0.145, 0.15, 0.155, 0.16, 0.165, 0.17, 0.175, 0.18, 0.185, 0.19, 0.195, 0.2],
                  y: [0, 0.0003, 0.0012, 0.0027, 0.0047, 0.0074, 0.0105, 0.0143, 0.0186, 0.0234, 0.0287, 0.0345, 0.0408, 0.0476, 0.0549, 0.0626, 0.0707, 0.0793, 0.0883, 0.0976, 0.1074, 0.1175, 0.1279, 0.1387, 0.1497, 0.1611, 0.1728, 0.1847, 0.1968, 0.2092, 0.2217, 0.2345, 0.2475, 0.2606, 0.2738, 0.2872, 0.3007, 0.3143, 0.328, 0.3417, 0.3555],
                  label: 'repetition ×3 (12 bits)'
                },
                {
                  kind: 'line',
                  x: [0, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04, 0.045, 0.05, 0.055, 0.06, 0.065, 0.07, 0.075, 0.08, 0.085, 0.09, 0.095, 0.1, 0.105, 0.11, 0.115, 0.12, 0.125, 0.13, 0.135, 0.14, 0.145, 0.15, 0.155, 0.16, 0.165, 0.17, 0.175, 0.18, 0.185, 0.19, 0.195, 0.2],
                  y: [0, 0.0005, 0.002, 0.0045, 0.0079, 0.0121, 0.0171, 0.0229, 0.0294, 0.0366, 0.0444, 0.0528, 0.0618, 0.0713, 0.0813, 0.0917, 0.1026, 0.1139, 0.1255, 0.1374, 0.1497, 0.1622, 0.175, 0.188, 0.2012, 0.2146, 0.2281, 0.2418, 0.2556, 0.2695, 0.2834, 0.2974, 0.3115, 0.3255, 0.3396, 0.3536, 0.3677, 0.3817, 0.3956, 0.4095, 0.4233],
                  label: 'Hamming(7,4) (7 bits)'
                }
              ]
            }
          },
          {
            t: 'p',
            text: 'Real systems combine these ideas. Every Ethernet and Wi-Fi frame ends with a CRC-32, and damaged frames are dropped so that TCP can resend. Error-correcting memory in servers uses SECDED Hamming codes. QR codes, CDs and space probes use stronger codes, such as Reed–Solomon codes, that repair long bursts of errors: a QR code at its highest level can still be read with roughly 30% of it damaged.'
          },
          {
            t: 'note',
            text: 'Parity bits, checksums and CRCs protect against **accidents**, not against **deliberate** changes. Anyone who alters a message can simply recompute its CRC. Detecting tampering needs a cryptographic hash combined with a secret key, which is where the next unit, cryptography and security, begins.'
          }
        ],
        practice: [
          {
            q: 'Find the even parity bit for the 7-bit words 1011001 and 1110110. An 8-bit word 10110111 (7 data bits and an even parity bit) arrives: does the check pass, and can you be sure it is correct?',
            a: '1011001 has four 1s, already even, so its parity bit is 0. 1110110 has five 1s, so its parity bit is 1 to make six. 10110111 has 1 + 0 + 1 + 1 + 0 + 1 + 1 + 1 = 6 ones, an even number, so the check passes. That does not prove it is correct: any even number of flips (2, 4, …) would also pass. With a small p, though, two flips are far less likely than none.'
          },
          {
            q: 'Compute the CRC of the message 1101 with the generator 1011 (x³ + x + 1). The receiver gets the frame 1101011. Is the error detected?',
            a: 'Append three zeros: 1101000. XOR 1011 at position 1: 1101 ⊕ 1011 = 0110, giving 0110000. Position 2: 1100 ⊕ 1011 = 0111, giving 0011100. Position 3: 1110 ⊕ 1011 = 0101, giving 0001010. Position 4: 1010 ⊕ 1011 = 0001, giving 0000001. The CRC is 001 and the frame sent is 1101001. The received 1101011 differs in the sixth bit, so E(x) = x. Its remainder is 010, not 000, so the error is detected (as every single-bit error is).'
          },
          {
            q: 'A Hamming(7,4) codeword arrives as 1010111. Find the syndrome, correct the word and read off the 4 data bits.',
            a: 'Positions 1 to 7 hold 1, 0, 1, 0, 1, 1, 1. Check 1 (positions 1, 3, 5, 7): 1 ⊕ 1 ⊕ 1 ⊕ 1 = 0. Check 2 (positions 2, 3, 6, 7): 0 ⊕ 1 ⊕ 1 ⊕ 1 = 1. Check 4 (positions 4, 5, 6, 7): 0 ⊕ 1 ⊕ 1 ⊕ 1 = 1. The syndrome s₄s₂s₁ = 110 = 6, so position 6 flipped. The corrected word is 1010101, and the data in positions 3, 5, 6, 7 is 1101. Check: encoding 1101 gives p₁ = 1 ⊕ 1 ⊕ 1 = 1, p₂ = 1 ⊕ 0 ⊕ 1 = 0, p₄ = 1 ⊕ 0 ⊕ 1 = 0, so 1010101 ✓.'
          },
          {
            q: 'A link has bit error rate p = 10⁻³. What is the chance that a 100-byte message arrives with no errors? If each bit is instead sent three times with majority voting and p = 0.05, what is the chance that one decoded bit is wrong?',
            a: '100 bytes is 800 bits. P(no errors) = (1 − 0.001)⁸⁰⁰ ≈ e^(−0.8) ≈ 0.449, so more than half of such messages are damaged without some error control. With triple repetition, a decoded bit is wrong when 2 or 3 copies flip: 3p²(1 − p) + p³ = 3 × 0.0025 × 0.95 + 0.000125 = 0.007125 + 0.000125 = 0.00725, about 0.7% instead of 5%.'
          }
        ],
        exercises: [
          {
            task: 'Write `crc(message, gen)` that returns the CRC of a bit string: append len(gen) − 1 zeros and do XOR long division. Use the generator 10011 (x⁴ + x + 1). For each test message print a line like `1101011011 -> CRC 1110`, then print `frame ok: True` if dividing the frame 1101011011 + 1110 leaves remainder 0000.',
            starter: `def crc(message, gen):
    r = len(gen) - 1
    work = [int(b) for b in message + '0' * r]
    # XOR gen under every leftmost 1, then return the last r bits.
    return '0' * r

gen = '10011'
for m in ['1101011011', '1001', '111000111']:
    print(m, '-> CRC', crc(m, gen))`,
            hint: 'Loop `for i in range(len(work) - r)`; if `work[i]` is 1, XOR `int(gen[j])` into `work[i + j]` for every j. To check the frame, run the same division on the frame without appending zeros (or note that the CRC of the frame is 0000).',
            solution: `def divide(bits, gen):
    r = len(gen) - 1
    work = [int(b) for b in bits]
    for i in range(len(work) - r):
        if work[i]:
            for j, g in enumerate(gen):
                work[i + j] ^= int(g)
    return ''.join(map(str, work[-r:]))

def crc(message, gen):
    return divide(message + '0' * (len(gen) - 1), gen)

gen = '10011'
for m in ['1101011011', '1001', '111000111']:
    print(m, '-> CRC', crc(m, gen))
print('frame ok:', divide('1101011011' + '1110', gen) == '0000')`,
            output: `1101011011 -> CRC 1110
1001 -> CRC 1000
111000111 -> CRC 1111
frame ok: True`
          },
          {
            task: 'Write `decode(word)` for Hamming(7,4): compute the syndrome from the three parity checks, flip the bit it points to (if any) and return the data bits from positions 3, 5, 6 and 7. For each received word print a line like `1010111 -> syndrome 6 -> data 1101`.',
            starter: `def decode(word):
    c = [0] + [int(b) for b in word]     # c[1]..c[7]
    syndrome = 0
    # For p in 1, 2, 4: if the XOR of positions i with i & p fails,
    # add p to the syndrome. Then flip c[syndrome] if it is not 0.
    data = ''.join(str(c[i]) for i in (3, 5, 6, 7))
    return syndrome, data

for w in ['1010111', '0110011', '0111011', '1111011', '0010011']:
    syndrome, data = decode(w)
    print(f'{w} -> syndrome {syndrome} -> data {data}')`,
            hint: 'Check p covers the positions i in 1..7 with `i & p` non-zero. If `sum(c[i] for those i) % 2` is 1, the check fails: add p to the syndrome.',
            solution: `def decode(word):
    c = [0] + [int(b) for b in word]     # c[1]..c[7]
    syndrome = 0
    for p in (1, 2, 4):
        if sum(c[i] for i in range(1, 8) if i & p) % 2:
            syndrome += p
    if syndrome:
        c[syndrome] ^= 1
    data = ''.join(str(c[i]) for i in (3, 5, 6, 7))
    return syndrome, data

for w in ['1010111', '0110011', '0111011', '1111011', '0010011']:
    syndrome, data = decode(w)
    print(f'{w} -> syndrome {syndrome} -> data {data}')`,
            output: `1010111 -> syndrome 6 -> data 1101
0110011 -> syndrome 0 -> data 1011
0111011 -> syndrome 4 -> data 1011
1111011 -> syndrome 5 -> data 1111
0010011 -> syndrome 2 -> data 1011`
          },
          {
            task: 'Use the encoder given to list all 16 Hamming(7,4) codewords. Write `distance(a, b)` (the number of positions where two bit lists differ) and find the minimum distance over all pairs of different codewords. Print `16 codewords`, then `minimum distance 3`, then `corrects 1, detects 2` worked out from d with the formulas ⌊(d − 1)/2⌋ and d − 1.',
            starter: `from itertools import combinations, product

def encode(d):
    c = [0] * 8
    c[3], c[5], c[6], c[7] = d
    for p in (1, 2, 4):
        c[p] = sum(c[i] for i in range(1, 8) if i & p) % 2
    return c[1:]

codewords = [encode(d) for d in product([0, 1], repeat=4)]
print(len(codewords), 'codewords')
# Write distance(a, b) and find the smallest distance over all pairs.`,
            hint: '`sum(x != y for x, y in zip(a, b))` counts the differences. `combinations(codewords, 2)` gives every pair once; take the `min` of their distances.',
            solution: `from itertools import combinations, product

def encode(d):
    c = [0] * 8
    c[3], c[5], c[6], c[7] = d
    for p in (1, 2, 4):
        c[p] = sum(c[i] for i in range(1, 8) if i & p) % 2
    return c[1:]

def distance(a, b):
    return sum(x != y for x, y in zip(a, b))

codewords = [encode(d) for d in product([0, 1], repeat=4)]
print(len(codewords), 'codewords')
d = min(distance(a, b) for a, b in combinations(codewords, 2))
print('minimum distance', d)
print(f'corrects {(d - 1) // 2}, detects {d - 1}')`,
            output: `16 codewords
minimum distance 3
corrects 1, detects 2`
          }
        ]
      }
    ]
  }
];
