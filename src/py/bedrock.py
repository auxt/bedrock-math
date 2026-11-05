"""bedrock: tiny charting helper for the Python windows in Bedrock Math.

    from bedrock import plot, scatter, bar, show
    plot(xs, ys, label='height')      # a line
    scatter(xs, ys, label='data')     # points
    bar(labels, values, label='...')  # bars
    show(title='...', xlabel='...', ylabel='...')  # draw everything added since the last show()

Inside the app, show() draws the chart under the output. Anywhere else it does nothing,
so the same code also runs in ordinary Python.
"""
import json
import math

__all__ = ['plot', 'scatter', 'bar', 'show']

_series = []
_MAX_POINTS = 4000


def _emit(payload):
    """Replaced by the app so a chart can be drawn. Does nothing in plain Python."""
    return None


def _numbers(values, what):
    try:
        out = [float(v) for v in values]
    except TypeError:
        raise TypeError(f'{what} must be a list of numbers (or a numpy array)') from None
    except ValueError:
        raise ValueError(f'{what} must contain only numbers') from None
    for v in out:
        if not math.isfinite(v):
            raise ValueError(f'{what} contains {v}: every value must be a finite number')
    return out


def _pair(xs, ys, kind):
    if ys is None:
        ys = xs
        xs = range(len(list(ys)))
    xs = _numbers(xs, 'x values')
    ys = _numbers(ys, 'y values')
    if len(xs) != len(ys):
        raise ValueError(f'{kind}(): x has {len(xs)} values but y has {len(ys)}; they must match')
    if not xs:
        raise ValueError(f'{kind}(): there are no points to draw')
    if len(xs) > _MAX_POINTS:
        step = math.ceil(len(xs) / _MAX_POINTS)
        xs, ys = xs[::step], ys[::step]
    return xs, ys


def plot(xs, ys=None, label=None):
    """Add a line through the points (xs[i], ys[i])."""
    xs, ys = _pair(xs, ys, 'plot')
    _series.append({'kind': 'line', 'x': xs, 'y': ys, 'label': None if label is None else str(label)})


def scatter(xs, ys=None, label=None):
    """Add separate points (xs[i], ys[i])."""
    xs, ys = _pair(xs, ys, 'scatter')
    _series.append({'kind': 'scatter', 'x': xs, 'y': ys, 'label': None if label is None else str(label)})


def bar(labels, values, label=None):
    """Add bars: one bar per label, with heights from values."""
    labels = [str(v) for v in labels]
    values = _numbers(values, 'bar heights')
    if len(labels) != len(values):
        raise ValueError(f'bar(): {len(labels)} labels but {len(values)} values; they must match')
    if not labels:
        raise ValueError('bar(): there are no bars to draw')
    if len(labels) > 60:
        raise ValueError('bar(): at most 60 bars fit on one chart')
    _series.append({'kind': 'bar', 'labels': labels, 'y': values, 'label': None if label is None else str(label)})


def show(title=None, xlabel=None, ylabel=None):
    """Draw everything added since the last show(), then start a fresh chart."""
    global _series
    if not _series:
        return
    chart = {'title': title and str(title), 'xlabel': xlabel and str(xlabel), 'ylabel': ylabel and str(ylabel), 'series': _series}
    _series = []
    _emit(json.dumps(chart))
