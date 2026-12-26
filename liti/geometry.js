(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const EPS = 1e-8;

  function svgNode(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, value));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function add(a, b) { return a.map((value, i) => value + b[i]); }
  function subtract(a, b) { return a.map((value, i) => value - b[i]); }
  function scale(a, factor) { return a.map(value => value * factor); }
  function dot(a, b) { return a.reduce((sum, value, i) => sum + value * b[i], 0); }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function length(a) { return Math.sqrt(dot(a, a)); }
  function normalize(a) { return scale(a, 1 / length(a)); }

  function projectionBasis(options = {}) {
    const azimuth = (options.azimuth ?? 42) * Math.PI / 180;
    const elevation = (options.elevation ?? 24) * Math.PI / 180;
    return {
      x: [Math.cos(azimuth), -Math.sin(azimuth), 0],
      y: [Math.sin(azimuth) * Math.sin(elevation), Math.cos(azimuth) * Math.sin(elevation), -Math.cos(elevation)],
      depth: [Math.sin(azimuth) * Math.cos(elevation), Math.cos(azimuth) * Math.cos(elevation), Math.sin(elevation)],
      elevation
    };
  }

  function project(point, basis) {
    return [dot(point, basis.x), dot(point, basis.y)];
  }

  function cubeModel() {
    return {
      points: {
        A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0],
        'A₁': [0, 0, 1], 'B₁': [1, 0, 1], 'C₁': [1, 1, 1], 'D₁': [0, 1, 1]
      },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'D₁'], ['D₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁'], ['D', 'D₁']],
      hidden: ['CD', 'DA', 'DD₁'],
      faces: [['A', 'B', 'B₁', 'A₁'], ['B', 'C', 'C₁', 'B₁']]
    };
  }

  function cuboidModel(params = {}) {
    const [w, d, h] = params.dimensions || [1.8, 1.15, 1.25];
    const model = cubeModel();
    Object.keys(model.points).forEach(key => {
      const p = model.points[key];
      model.points[key] = [p[0] * w, p[1] * d, p[2] * h];
    });
    return model;
  }

  function triangularPrismModel(params = {}) {
    const h = params.height || 1.5;
    return {
      points: { A: [0, 0, 0], B: [1.4, 0, 0], C: [0, 1, 0], 'A₁': [0, 0, h], 'B₁': [1.4, 0, h], 'C₁': [0, 1, h] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'],
      faces: [['A', 'B', 'B₁', 'A₁'], ['B', 'C', 'C₁', 'B₁']]
    };
  }

  function pyramidModel(params = {}) {
    const h = params.height || 1.55;
    return {
      points: { P: [.5, .5, h], A: [0, 0, 0], B: [1.35, 0, 0], C: [1.35, 1, 0], D: [0, 1, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['P', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['PC', 'CD', 'DA'],
      faces: [['P', 'A', 'B'], ['P', 'B', 'C']],
      aux: params.diagonal ? [['A', 'C'], ['B', 'D']] : []
    };
  }

  function tetrahedronModel(params = {}) {
    return {
      points: { P: params.apex || [.25, .2, 1.55], A: [0, 0, 0], B: [1.45, 0, 0], C: [.35, 1.1, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['A', 'B'], ['B', 'C'], ['C', 'A']],
      hidden: ['AC'],
      faces: [['P', 'A', 'B'], ['P', 'B', 'C']],
      aux: params.altitude ? [['P', 'O']] : [],
      extraPoints: params.altitude ? { O: [.25, .2, 0] } : {}
    };
  }

  function triangularFrustumModel() {
    const bottom = [[4, 0, 0], [-2, 2 * Math.sqrt(3), 0], [-2, -2 * Math.sqrt(3), 0]];
    const top = [[3, 0, 1], [-1.5, 1.5 * Math.sqrt(3), 1], [-1.5, -1.5 * Math.sqrt(3), 1]];
    return {
      points: { A: bottom[0], B: bottom[1], C: bottom[2], 'A₁': top[0], 'B₁': top[1], 'C₁': top[2] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['BC', 'B₁C₁', 'BB₁'],
      faces: [['A', 'B', 'B₁', 'A₁'], ['A', 'C', 'C₁', 'A₁']]
    };
  }

  function getModel(figure) {
    if (figure.points && figure.edges) return { ...figure, hidden: figure.hidden || [], faces: figure.faces || [], aux: figure.aux || [] };
    const preset = figure.preset || 'cube';
    if (preset === 'cube') return cubeModel();
    if (preset === 'cuboid') return cuboidModel(figure.params);
    if (preset === 'triangularPrism') return triangularPrismModel(figure.params);
    if (preset === 'triangularFrustum') return triangularFrustumModel();
    if (preset === 'pyramid') return pyramidModel(figure.params);
    if (preset === 'tetrahedron') return tetrahedronModel(figure.params);
    return cubeModel();
  }

  function createBaseSvg(title) {
    const svg = svgNode('svg', { viewBox: '0 0 480 330', role: 'img', 'aria-label': title || '立体几何示意图' });
    const titleNode = svgNode('title', {}, title || '立体几何示意图');
    svg.appendChild(titleNode);
    return svg;
  }

  function fitProjection(points, basis, width = 480, height = 330, padding = 50) {
    const projected = points.map(point => project(point, basis));
    const xs = projected.map(p => p[0]);
    const ys = projected.map(p => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const unit = Math.min((width - 2 * padding) / Math.max(maxX - minX, .01), (height - 2 * padding) / Math.max(maxY - minY, .01));
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    return point => {
      const p = project(point, basis);
      return [width / 2 + (p[0] - cx) * unit, height / 2 + (p[1] - cy) * unit];
    };
  }

  function appendPolyhedron(svg, figure) {
    const model = getModel(figure);
    Object.assign(model.points, model.extraPoints || {});
    const basis = projectionBasis(figure.view);
    const values = Object.values(model.points);
    const map = figure.map || fitProjection(values, basis, 480, 330, figure.padding || 48);
    const hidden = new Set(model.hidden || []);

    function edgeKey(a, b) { return a + b; }
    function isHidden(a, b) { return hidden.has(edgeKey(a, b)) || hidden.has(edgeKey(b, a)); }

    (model.faces || []).forEach(face => {
      const points = face.map(key => map(model.points[key]).join(',')).join(' ');
      svg.appendChild(svgNode('polygon', { points, class: 'geometry-face' }));
    });

    (model.aux || []).forEach(([a, b]) => {
      const p1 = map(model.points[a]), p2 = map(model.points[b]);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: 'geometry-aux' }));
    });

    model.edges.forEach(([a, b]) => {
      const p1 = map(model.points[a]), p2 = map(model.points[b]);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: isHidden(a, b) ? 'geometry-hidden' : 'geometry-edge' }));
    });

    const projectedCenter = values.reduce((center, point) => add(center, project(point, basis)), [0, 0]).map(value => value / values.length);
    Object.entries(model.points).forEach(([label, point]) => {
      const p = map(point);
      if (model.extraPoints && model.extraPoints[label]) svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 2.6, class: 'geometry-point' }));
      const raw = project(point, basis);
      let dx = raw[0] - projectedCenter[0], dy = raw[1] - projectedCenter[1];
      const magnitude = Math.hypot(dx, dy) || 1;
      dx = dx / magnitude * 13;
      dy = dy / magnitude * 13;
      const custom = (figure.labelOffsets || {})[label];
      if (custom) [dx, dy] = custom;
      svg.appendChild(svgNode('text', { x: p[0] + dx, y: p[1] + dy + 4, class: 'geometry-label', 'text-anchor': 'middle' }, label));
    });
    return { model, basis, map };
  }

  function renderSphereBox(container, figure) {
    const svg = createBaseSvg(figure.title || '长方体与其外接球');
    const model = cuboidModel(figure.params);
    const points = Object.values(model.points);
    const min = [0, 1, 2].map(i => Math.min(...points.map(p => p[i])));
    const max = [0, 1, 2].map(i => Math.max(...points.map(p => p[i])));
    const center = min.map((value, i) => (value + max[i]) / 2);
    const radius = length(subtract(max, center));
    const basis = projectionBasis(figure.view);
    const allPoints = points.concat([add(center, [radius, 0, 0]), add(center, [-radius, 0, 0]), add(center, [0, radius, 0]), add(center, [0, -radius, 0]), add(center, [0, 0, radius]), add(center, [0, 0, -radius])]);
    const map = fitProjection(allPoints, basis, 480, 330, 36);
    const c = map(center);
    const projectedRadius = Math.abs(map(add(center, [radius, 0, 0]))[0] - c[0]) / Math.abs(basis.x[0]);
    svg.appendChild(svgNode('circle', { cx: c[0], cy: c[1], r: projectedRadius, fill: '#eee5d8', 'fill-opacity': .35, stroke: '#b28a68', 'stroke-width': 1.35 }));
    svg.appendChild(svgNode('ellipse', { cx: c[0], cy: c[1], rx: projectedRadius, ry: projectedRadius * Math.sin(basis.elevation), fill: 'none', stroke: '#b28a68', 'stroke-width': 1, 'stroke-dasharray': '4 4' }));
    appendPolyhedron(svg, { ...figure, points: model.points, edges: model.edges, hidden: model.hidden, faces: [], view: figure.view, map });
    const o = map(center);
    svg.appendChild(svgNode('circle', { cx: o[0], cy: o[1], r: 2.8, class: 'geometry-point' }));
    svg.appendChild(svgNode('text', { x: o[0] + 10, y: o[1] - 7, class: 'geometry-label' }, 'O'));
    container.replaceChildren(svg);
  }

  function renderCone(container, figure) {
    const svg = createBaseSvg(figure.title || '圆锥示意图');
    const cx = 240, top = 48, baseY = 248, rx = 118, ry = 37;
    svg.appendChild(svgNode('ellipse', { cx, cy: baseY, rx, ry, fill: '#eee5d8', 'fill-opacity': .45, stroke: '#777970', 'stroke-width': 1.4 }));
    svg.appendChild(svgNode('path', { d: `M ${cx - rx} ${baseY} L ${cx} ${top} L ${cx + rx} ${baseY}`, class: 'geometry-edge' }));
    svg.appendChild(svgNode('path', { d: `M ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${baseY}`, class: 'geometry-hidden' }));
    svg.appendChild(svgNode('line', { x1: cx, y1: top, x2: cx, y2: baseY, class: 'geometry-aux' }));
    svg.appendChild(svgNode('line', { x1: cx, y1: baseY, x2: cx + rx * .72, y2: baseY + ry * .69, class: 'geometry-aux' }));
    [['P', cx, top - 12], ['O', cx - 12, baseY - 8], ['A', cx + rx * .72 + 12, baseY + ry * .69 + 8], ['h', cx + 10, (top + baseY) / 2], ['r', cx + rx * .39, baseY + 25]].forEach(([text, x, y]) => svg.appendChild(svgNode('text', { x, y, class: 'geometry-label' }, text)));
    container.replaceChildren(svg);
  }

  function renderSphereSection(container, figure) {
    const svg = createBaseSvg(figure.title || '球及其截面圆');
    const R = 4, r = 2, d = 2 * Math.sqrt(3);
    const O = [0, 0, 0], O1 = [0, 0, -d];
    const triangle = [[2, 0, -d], [-1, Math.sqrt(3), -d], [-1, -Math.sqrt(3), -d]];
    const basis = projectionBasis(figure.view || { azimuth: 35, elevation: 25 });
    const extrema = [[R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]];
    const map = fitProjection(extrema, basis, 480, 330, 32);
    const center = map(O), sectionCenter = map(O1);
    const projectedRadius = Math.abs(map([R, 0, 0])[0] - center[0]) / Math.abs(basis.x[0]);
    const sectionRx = Math.abs(map([r, 0, -d])[0] - sectionCenter[0]) / Math.abs(basis.x[0]);
    svg.appendChild(svgNode('circle', { cx: center[0], cy: center[1], r: projectedRadius, fill: '#eee5d8', 'fill-opacity': .32, stroke: '#9c7d60', 'stroke-width': 1.4 }));
    svg.appendChild(svgNode('ellipse', { cx: sectionCenter[0], cy: sectionCenter[1], rx: sectionRx, ry: sectionRx * Math.sin(basis.elevation), fill: '#e4d4c0', 'fill-opacity': .48, stroke: '#966038', 'stroke-width': 1.5 }));
    const labels = ['A', 'B', 'C'];
    triangle.forEach((point, i) => {
      const next = map(triangle[(i + 1) % 3]), current = map(point);
      svg.appendChild(svgNode('line', { x1: current[0], y1: current[1], x2: next[0], y2: next[1], class: 'geometry-edge' }));
    });
    [[O, O1], [O1, triangle[0]], [O, triangle[0]]].forEach(([a, b], index) => {
      const p1 = map(a), p2 = map(b);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: index === 2 ? 'geometry-edge' : 'geometry-aux' }));
    });
    [[O, 'O', 10, -8], [O1, 'O₁', 12, 17]].forEach(([point, label, dx, dy]) => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 2.8, class: 'geometry-point' }));
      svg.appendChild(svgNode('text', { x: p[0] + dx, y: p[1] + dy, class: 'geometry-label' }, label));
    });
    const offsets = [[15, 2], [-12, -9], [-12, 16]];
    triangle.forEach((point, i) => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 2.7, class: 'geometry-point' }));
      svg.appendChild(svgNode('text', { x: p[0] + offsets[i][0], y: p[1] + offsets[i][1], class: 'geometry-label' }, labels[i]));
    });
    svg.appendChild(svgNode('text', { x: (center[0] + map(triangle[0])[0]) / 2 + 8, y: (center[1] + map(triangle[0])[1]) / 2 - 7, class: 'geometry-small-label' }, 'R = 4'));
    svg.appendChild(svgNode('text', { x: sectionCenter[0] + 10, y: (sectionCenter[1] + map(triangle[0])[1]) / 2, class: 'geometry-small-label' }, 'r = 2'));
    container.replaceChildren(svg);
  }

  function renderThreeViews(container, figure) {
    const svg = createBaseSvg(figure.title || '几何体三视图');
    svg.setAttribute('viewBox', '0 0 540 380');
    const unit = figure.scale || 30;
    const origins = figure.origins || { front: [90, 155], side: [350, 155], top: [90, 335] };
    figure.views.forEach(view => {
      const origin = origins[view.key];
      const map = point => [origin[0] + point[0] * unit, origin[1] - point[1] * unit];
      if (view.grid) {
        const [width, height] = view.grid;
        for (let x = 0; x <= width + EPS; x++) {
          const a = map([x, 0]), b = map([x, height]);
          svg.appendChild(svgNode('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#e5ded3', 'stroke-width': .7 }));
        }
        for (let y = 0; y <= height + EPS; y++) {
          const a = map([0, y]), b = map([width, y]);
          svg.appendChild(svgNode('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#e5ded3', 'stroke-width': .7 }));
        }
      }
      if (view.closed) {
        svg.appendChild(svgNode('polygon', { points: view.points.map(point => map(point).join(',')).join(' '), fill: '#e9dfd0', 'fill-opacity': .35, stroke: 'none' }));
      }
      view.edges.forEach(([a, b, hidden]) => {
        const p1 = map(view.points[a]), p2 = map(view.points[b]);
        svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: hidden ? 'geometry-hidden' : 'geometry-edge' }));
      });
      const labelX = origin[0] + (view.labelX || 0) * unit;
      const labelY = origin[1] + (view.labelY ?? 1) * unit;
      svg.appendChild(svgNode('text', { x: labelX, y: labelY, class: 'geometry-small-label', 'text-anchor': 'middle' }, view.title));
      (view.labels || []).forEach(label => {
        const p = map(label.at);
        svg.appendChild(svgNode('text', { x: p[0], y: p[1], class: 'geometry-small-label', 'text-anchor': 'middle' }, label.text));
      });
    });
    container.replaceChildren(svg);
  }

  function renderSphereTrihedron(container, figure) {
    const svg = createBaseSvg(figure.title || '球面上的三条两两垂直半径');
    const R = 6, O = [0, 0, 0], A = [R, 0, 0], B = [0, R, 0], C = [0, 0, R];
    const basis = projectionBasis(figure.view || { azimuth: 40, elevation: 25 });
    const map = fitProjection([[R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]], basis, 480, 330, 36);
    const center = map(O);
    const projectedRadius = Math.abs(map(A)[0] - center[0]) / Math.abs(basis.x[0]);
    svg.appendChild(svgNode('circle', { cx: center[0], cy: center[1], r: projectedRadius, fill: '#eee5d8', 'fill-opacity': .3, stroke: '#9c7d60', 'stroke-width': 1.4 }));
    svg.appendChild(svgNode('polygon', { points: [A, B, C].map(point => map(point).join(',')).join(' '), fill: '#e7eee9', 'fill-opacity': .32, stroke: '#788b81', 'stroke-width': 1 }));
    [[O, A], [O, B], [O, C]].forEach(([a, b]) => {
      const p1 = map(a), p2 = map(b);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: 'geometry-edge' }));
    });
    [[O, 'O', 10, 17], [A, 'A', 15, 5], [B, 'B', -14, 8], [C, 'C', 0, -12]].forEach(([point, label, dx, dy]) => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 2.8, class: 'geometry-point' }));
      svg.appendChild(svgNode('text', { x: p[0] + dx, y: p[1] + dy, class: 'geometry-label' }, label));
    });
    container.replaceChildren(svg);
  }

  function renderStaticCubeSection(container, figure) {
    const t = figure.params?.t ?? 1.5;
    const vertices = cubeSection(t);
    if (!verifySection(vertices, t)) throw new Error('截面校验未通过');
    const svg = createBaseSvg(figure.title || '正方体截面');
    const basis = projectionBasis(figure.view || { azimuth: 42, elevation: 24 });
    const map = fitProjection(Object.values(CUBE.points), basis, 480, 330, 52);
    CUBE.edges.forEach(([a, b]) => {
      const p1 = map(CUBE.points[a]), p2 = map(CUBE.points[b]);
      const hidden = CUBE.hidden.includes(a + b) || CUBE.hidden.includes(b + a);
      svg.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: hidden ? 'geometry-hidden' : 'geometry-edge' }));
    });
    svg.appendChild(svgNode('polygon', { points: vertices.map(point => map(point).join(',')).join(' '), fill: '#b77345', 'fill-opacity': .3, stroke: '#966038', 'stroke-width': 2.2 }));
    vertices.forEach(point => {
      const p = map(point);
      svg.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 3, fill: '#966038' }));
    });
    container.replaceChildren(svg);
  }

  function renderFigure(container, figure = {}) {
    if (!container) return;
    if (figure.preset === 'sphereBox') return renderSphereBox(container, figure);
    if (figure.preset === 'sphereSection') return renderSphereSection(container, figure);
    if (figure.preset === 'sphereTrihedron') return renderSphereTrihedron(container, figure);
    if (figure.preset === 'threeViews') return renderThreeViews(container, figure);
    if (figure.preset === 'sectionCube') return renderStaticCubeSection(container, figure);
    if (figure.preset === 'cone') return renderCone(container, figure);
    const svg = createBaseSvg(figure.title);
    appendPolyhedron(svg, figure);
    container.replaceChildren(svg);
  }

  const CUBE = cubeModel();
  const CUBE_EDGES = CUBE.edges.map(([a, b]) => [CUBE.points[a], CUBE.points[b]]);

  function cubeSection(t) {
    const intersections = [];
    CUBE_EDGES.forEach(([a, b]) => {
      const da = a[0] + a[1] + a[2] - t;
      const db = b[0] + b[1] + b[2] - t;
      if (Math.abs(da) < EPS) intersections.push([...a]);
      if (Math.abs(db) < EPS) intersections.push([...b]);
      if (da * db < -EPS * EPS) {
        const ratio = da / (da - db);
        intersections.push(add(a, scale(subtract(b, a), ratio)));
      }
    });
    const unique = [];
    intersections.forEach(point => {
      if (!unique.some(other => length(subtract(point, other)) < EPS)) unique.push(point);
    });
    if (unique.length < 3) return unique;
    const center = scale(unique.reduce((sum, point) => add(sum, point), [0, 0, 0]), 1 / unique.length);
    const normal = normalize([1, 1, 1]);
    const u = normalize(cross(normal, [0, 0, 1]));
    const v = cross(normal, u);
    return unique.sort((a, b) => {
      const pa = subtract(a, center), pb = subtract(b, center);
      return Math.atan2(dot(pa, v), dot(pa, u)) - Math.atan2(dot(pb, v), dot(pb, u));
    });
  }

  function verifySection(vertices, t) {
    if (vertices.length < 3) return false;
    const onCubeAndPlane = vertices.every(p => p.every(x => x >= -EPS && x <= 1 + EPS) && Math.abs(p[0] + p[1] + p[2] - t) < EPS);
    if (!onCubeAndPlane) return false;
    const u = normalize(cross(normalize([1, 1, 1]), [0, 0, 1]));
    const v = cross(normalize([1, 1, 1]), u);
    let orientation = 0;
    for (let i = 0; i < vertices.length; i++) {
      const a = subtract(vertices[(i + 1) % vertices.length], vertices[i]);
      const b = subtract(vertices[(i + 2) % vertices.length], vertices[(i + 1) % vertices.length]);
      const z = dot(a, u) * dot(b, v) - dot(a, v) * dot(b, u);
      if (Math.abs(z) > EPS) {
        if (orientation && Math.sign(z) !== orientation) return false;
        orientation = Math.sign(z);
      }
    }
    return true;
  }

  function mountSectionDemo(container, controls) {
    const svg = createBaseSvg('单位正方体被平面x加y加z等于t所截的截面动画');
    container.replaceChildren(svg);
    const basis = projectionBasis({ azimuth: 42, elevation: 24 });
    const map = fitProjection(Object.values(CUBE.points), basis, 480, 340, 60);
    const cubeGroup = svgNode('g');
    CUBE.edges.forEach(([a, b]) => {
      const p1 = map(CUBE.points[a]), p2 = map(CUBE.points[b]);
      const hidden = CUBE.hidden.includes(a + b) || CUBE.hidden.includes(b + a);
      cubeGroup.appendChild(svgNode('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: hidden ? 'geometry-hidden' : 'geometry-edge' }));
    });
    Object.entries(CUBE.points).forEach(([label, point]) => {
      const p = map(point);
      const offsets = { A: [-13, 18], B: [0, 20], C: [15, 9], D: [-15, 2], 'A₁': [-13, -8], 'B₁': [0, -10], 'C₁': [14, -5], 'D₁': [-15, -5] };
      const offset = offsets[label];
      cubeGroup.appendChild(svgNode('text', { x: p[0] + offset[0], y: p[1] + offset[1], class: 'geometry-label', 'text-anchor': 'middle' }, label));
    });
    const sectionGroup = svgNode('g');
    svg.appendChild(cubeGroup);
    svg.appendChild(sectionGroup);
    let animationFrame = 0;
    let lastTime = 0;
    let direction = 1;

    function update(value) {
      const t = Math.max(.01, Math.min(2.99, Number(value)));
      controls.input.value = t;
      controls.readout.textContent = `t = ${t.toFixed(2)}`;
      const vertices = cubeSection(t);
      sectionGroup.replaceChildren();
      if (!verifySection(vertices, t)) {
        controls.status.textContent = '图形校验未通过，已停止绘制截面。';
        return false;
      }
      const points = vertices.map(point => map(point).join(',')).join(' ');
      sectionGroup.appendChild(svgNode('polygon', { points, fill: '#b77345', 'fill-opacity': .3, stroke: '#966038', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }));
      vertices.forEach(point => {
        const p = map(point);
        sectionGroup.appendChild(svgNode('circle', { cx: p[0], cy: p[1], r: 3, fill: '#966038' }));
      });
      const name = vertices.length === 3 ? '三角形' : vertices.length === 6 ? '六边形' : `${vertices.length}边形`;
      controls.status.textContent = `${name}截面 · ${vertices.length} 个顶点\n双重校验通过：顶点在棱上，且满足共面条件`;
      controls.status.style.whiteSpace = 'pre-line';
      return true;
    }

    function stop() {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      controls.button.textContent = '播放演示';
      controls.button.setAttribute('aria-pressed', 'false');
    }

    function tick(time) {
      if (!lastTime) lastTime = time;
      const delta = Math.min((time - lastTime) / 1000, .05);
      lastTime = time;
      let next = Number(controls.input.value) + direction * delta * .48;
      if (next >= 2.94 || next <= .06) direction *= -1;
      next = Math.max(.06, Math.min(2.94, next));
      update(next);
      animationFrame = requestAnimationFrame(tick);
    }

    controls.input.addEventListener('input', event => { stop(); update(event.target.value); });
    controls.button.addEventListener('click', () => {
      if (animationFrame) return stop();
      lastTime = 0;
      controls.button.textContent = '暂停演示';
      controls.button.setAttribute('aria-pressed', 'true');
      animationFrame = requestAnimationFrame(tick);
    });
    update(controls.input.value || 1.5);
    return { update, stop, cubeSection, verifySection };
  }

  global.Geo = { renderFigure, cubeSection, verifySection, mountSectionDemo, project, projectionBasis };
})(typeof window !== 'undefined' ? window : globalThis);
