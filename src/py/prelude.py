# Run before every program in the app's Python windows (and by the content checker, so outputs match).
# input() echoes what was read, like a terminal, and reads from the Input box text.
import builtins as _b
import sys as _sys


def _bedrock_input(prompt=''):
    _sys.stdout.write(str(prompt))
    line = _sys.stdin.readline()
    if not line:
        raise EOFError('input() ran out of lines: type more lines in the Input box, one per input()')
    line = line.rstrip('\r\n')
    _sys.stdout.write(line + '\n')
    return line


_b.input = _bedrock_input
del _b
