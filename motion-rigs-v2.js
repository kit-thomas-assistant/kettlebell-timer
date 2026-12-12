// Procedural 3D demonstrations. Distances are in metres, Y up, Z forward.
// The existing public interface is shared by the library, preview and timers.
(() => {
  'use strict';
  const catalog = [
    ['Goblet Squat', 'squat', 1],
    ['Sumo Squat', 'sumo-squat', 1],
    ['Double KB Front Squat', 'double-front-squat', 2],
    ['Goblet Cossack Squat', 'goblet-cossack', 1],
    ['Squat au poids du corps', 'air-squat', 0],
    ['Squat tempo', 'tempo-air-squat', 0],
    ['Fente arrière alternée', 'reverse-lunge-bw', 0],
    ['Goblet Reverse Lunge', 'goblet-reverse-lunge', 1],
    ['Tactical Lunge', 'tactical-lunge', 1],
    ['KB Deadlift', 'kb-deadlift', 1],
    ['KB Romanian Deadlift', 'kb-rdl', 1],
    ['Single-Leg RDL sans charge', 'single-leg-rdl-bw', 0],
    ['Pont fessier', 'glute-bridge', 0],
    ['Pont fessier une jambe', 'single-leg-glute-bridge', 0],
    ['Mollet une jambe', 'single-leg-calf-raise', 0],
    ['Kettlebell Swing', 'swing', 1],
    ['Single Swing (G)', 'single-arm-swing', 1],
    ['Single Swing (D)', 'single-arm-swing', 1],
    ['Rotational Swing', 'rotational-swing', 1],
    ['Clean (G)', 'single-arm-clean', 1],
    ['Clean (D)', 'single-arm-clean', 1],
    ['Clean à deux mains', 'two-hand-clean', 1],
    ['Dead Clean (G)', 'dead-clean', 1],
    ['Dead Clean (D)', 'dead-clean', 1],
    ['Bottoms-Up Clean', 'bottoms-up-clean', 1],
    ['Squat Clean', 'squat-clean', 1],
    ['Snatch (G)', 'snatch', 1],
    ['Snatch (D)', 'snatch', 1],
    ['High Pull (G)', 'high-pull', 1],
    ['High Pull (D)', 'high-pull', 1],
    ['Press (gauche)', 'strict-press-standing', 1],
    ['Press (droite)', 'strict-press-standing', 1],
    ['Press par côté', 'strict-press-standing', 1],
    ['Push Press (G)', 'push-press', 1],
    ['Push Press (D)', 'push-press', 1],
    ['Clean & Press (G)', 'clean-and-press', 1],
    ['Clean & Press (D)', 'clean-and-press', 1],
    ['Half-Kneeling Press', 'half-kneeling-press', 1],
    ['Seated Strict Press', 'seated-strict-press', 1],
    ['Thruster (G)', 'thruster', 1],
    ['Thruster (D)', 'thruster', 1],
    ['Thruster par côté', 'thruster', 1],
    ['Clean + Thruster par côté', 'clean-thruster', 1],
    ['Row (gauche)', 'one-arm-row', 1],
    ['Row (droite)', 'one-arm-row', 1],
    ['Row par côté', 'one-arm-row', 1],
    ['Suitcase Row', 'suitcase-row', 1],
    ['Gorilla Row', 'gorilla-row', 2],
    ['Renegade Row', 'renegade-row', 2],
    ['Floor Press', 'single-arm-floor-press', 1],
    ['Floor Press par côté', 'single-arm-floor-press', 1],
    ['Half Get-Up Press', 'half-get-up-press', 1],
    ['Kettlebell Pullover', 'kb-pullover', 1],
    ['Dead Bug Pullover', 'dead-bug-pullover', 1],
    ['Turkish Get-Up (G)', 'tgu', 1],
    ['Turkish Get-Up (D)', 'tgu', 1],
    ['Kettlebell Arm Bar', 'kb-arm-bar', 1],
    ['Windmill (G)', 'windmill', 1],
    ['Windmill (D)', 'windmill', 1],
    ['Halo', 'halo', 1],
    ['Slingshot', 'slingshot', 1],
    ['Figure 8', 'figure-8', 1],
    ['Farmer Carry', 'farmer-carry', 2],
    ['Suitcase March', 'suitcase-march', 1],
    ['Front Rack March', 'front-rack-march', 1],
    ['Goblet Curl', 'goblet-curl', 1],
    ['Extension triceps au-dessus de la tête', 'overhead-triceps-extension', 1],
    ['Toe Taps', 'toe-taps', 1],
    ['Pompes au sol', 'floor-push-up', 0],
    ['Pompes inclinées', 'incline-push-up', 0],
    ['Pompe décalée sur kettlebell', 'offset-kb-push-up', 1],
    ['Push-up + kettlebell drag', 'push-up-kb-drag', 1],
    ['Pompes serrées au sol', 'floor-close-grip-push-up', 0],
    ['Pompes serrées inclinées', 'incline-close-grip-push-up', 0],
    ['Pike Press', 'pike-press', 0],
    ['Dip sur chaise stable', 'chair-dip', 0],
    ['Planche avant-bras', 'forearm-plank', 0],
    ['Planche latérale (G)', 'side-plank', 0],
    ['Planche latérale (D)', 'side-plank', 0],
    ['Planche latérale', 'side-plank', 0],
    ['Planche haute plus', 'high-plank-plus', 0],
    ['Dead Bug', 'dead-bug', 0],
    ['Hollow Body Tuck', 'hollow-body-tuck', 0],
    ['Reverse Crunch', 'reverse-crunch', 0],
    ['Mountain Climber', 'mountain-climber', 0],
    ['Bear Plank Shoulder Tap', 'bear-plank-shoulder-tap', 0],
    ['Bird Dog', 'bird-dog', 0],
    ['W au sol', 'prone-w', 0],
    ['Y au sol', 'prone-y', 0],
    ['Ange inversé', 'reverse-snow-angel', 0],
    ['Fente avant dynamique', 'mobility-0', 0],
    ['Mobilité latérale hanches/adducteurs', 'mobility-1', 0],
    ['Squat profond mains au sol', 'mobility-2', 0],
    ['Elephant Walk', 'mobility-3', 0],
    ['Transitions 90/90', 'mobility-4', 0],
    ['Squat Cosaque assisté', 'mobility-5', 0],
    ['Squat cavalier', 'mobility-6', 0],
  ];
  const PI = Math.PI,
    TAU = 2 * PI,
    { sin, cos, sqrt, abs, min, max } = Math;
  const X = [1, 0, 0],
    Y = [0, 1, 0],
    Z = [0, 0, 1],
    sides = [-1, 1];
  const add = ([x, y, z], [a, b, c]) => [x + a, y + b, z + c];
  const mul = ([x, y, z], k) => [x * k, y * k, z * k];
  const sub = (a, b) => add(a, mul(b, -1));
  const dot = ([x, y, z], [a, b, c]) => x * a + y * b + z * c;
  const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
  const len = (a) => sqrt(dot(a, a));
  const unit = (a) => mul(a, 1 / (len(a) || 1));
  const off = (a, d, k) => add(a, mul(d, k));
  const mix = (a, b, t) => off(a, sub(b, a), t);
  const clip = (x) => max(0, min(1, x));
  const smooth = (x) => clip(x) ** 2 * (3 - 2 * clip(x));
  const ramp = (x, a, b) => smooth((x - a) / (b - a));
  const pulse = (x, a, b, c, d) => ramp(x, a, b) * (1 - ramp(x, c, d));
  const cycle = (t) => (1 - cos(TAU * t)) / 2;
  const reject = (v, n) => off(v, n, -dot(v, n));
  function perpendicular(v, n) {
    const p = reject(v, n);
    return unit(len(p) > 0.0001 ? p : reject(abs(n[0]) < 0.9 ? X : Y, n));
  }

  // Solve the elbow/knee on the intersection of two spheres. The pole
  // selects the anatomical bending plane, independently of camera angle.
  function joint(a, b, pole, l1, l2) {
    const delta = sub(b, a),
      axis = unit(delta),
      d = max(0.001, len(delta));
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    return off(off(a, axis, along), perpendicular(pole, axis), sqrt(max(0, l1 * l1 - along * along)));
  }

  const profiles = new Map(
    catalog.map(([name, id, count]) => [name, { name, id, count, mirror: /\(D\)|droite/.test(name) }]),
  );
  const normalize = (name) =>
    String(name)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase();
  const aliases = new Map([...profiles].map(([name, profile]) => [normalize(name), profile]));
  aliases.set('kb swing', profiles.get('Kettlebell Swing'));
  const resolve = (name) => profiles.get(name) || aliases.get(normalize(name));
  const is = (id, list) => list.split(' ').includes(id);
  function period(id) {
    if (id === 'tgu') return 14200;
    if (is(id, 'clean-and-press clean-thruster half-get-up-press tactical-lunge push-up-kb-drag'))
      return 6800;
    if (is(id, 'tempo-air-squat kb-arm-bar bird-dog dead-bug mobility-4')) return 5500;
    if (is(id, 'swing single-arm-swing rotational-swing toe-taps mountain-climber')) return 2050;
    if (is(id, 'farmer-carry suitcase-march front-rack-march')) return 2450;
    if (is(id, 'gorilla-row renegade-row reverse-lunge-bw goblet-reverse-lunge figure-8')) return 4800;
    return 3600;
  }
  function frame(profile, t) {
    const { id } = profile;
    const one = (...names) => names.includes(id);
    const phase = t * TAU,
      half = t % 1 < 0.5 ? 1 : -1,
      step = (2 * t) % 1;
    const u = id === 'tgu' ? 1 - abs(2 * t - 1) : cycle(t);
    const alternating = cycle(step);
    const body = { id, bells: [], props: [], limbs: {}, yaw: 38, pitch: 10 };
    let H, S, U, F, R, hips;
    function spine(h, tilt = 0, turn = 0, roll = 0, hipAxis = X) {
      H = body.pelvis = h;
      const front = [sin(turn), 0, cos(turn)],
        right = [cos(turn), 0, -sin(turn)];
      U = body.up = add(mul(Y, cos(tilt)), mul(front, sin(tilt)));
      const base = cross(right, U);
      R = body.right = add(mul(right, cos(roll)), mul(base, sin(roll)));
      F = body.front = cross(R, U);
      S = body.chest = off(H, U, 0.54);
      hips = body.hips = hipAxis;
      for (const s of sides) {
        const shoulder = off(S, R, s * 0.203);
        body.limbs[s] = {
          hip: off(H, hips, s * 0.098),
          shoulder,
          ankle: [s * 0.185, 0.085, 0],
          kneePole: [s * 0.24, 0, 1],
          toe: [s * 0.2, 0, 1],
          hand: add(shoulder, [s * 0.05, -0.634, 0.065]),
          elbowPole: [s * 0.55, -0.4, -1],
        };
      }
    }
    const limb = (s) => body.limbs[s];
    const hand = (s, target, pole, elbow) =>
      Object.assign(limb(s), { hand: target, elbowPole: pole || [s * 0.55, -1, -0.4], elbow });
    const foot = (s, target, pole, toe, knee) =>
      Object.assign(limb(s), {
        ankle: target,
        kneePole: pole || [s * 0.16, 0, 1],
        toe: toe || [s * 0.15, 0, 1],
        knee,
      });
    function bell(grip, down = [0, -1, 0], axis = X) {
      const d = unit(down);
      body.bells.push({ grip, down: d, axis: perpendicular(axis, d) });
    }
    function both(grip, down, width = 0.061) {
      for (const s of sides) hand(s, off(grip, X, s * width));
      bell(grip, down);
    }
    const hang = (s, p, d, axis, pole) => {
      hand(s, p, pole);
      bell(p, d, axis);
    };
    function goblet() {
      const center = add(S, [0, -0.045, 0.24]);
      both(center, [0, -1, 0], 0.083);
    }
    function rack(s, p = 0) {
      const a = limb(s).shoulder;
      const grip = add(a, [
        s * (-0.032 + 0.032 * p + 0.08 * sin(p * PI)),
        0.054 + 0.593 * p,
        0.194 * (1 - p) + 0.027 * p,
      ]);
      hang(s, grip, [s * 0.85, -0.55, -0.32], Z, [s * 0.65, -1, 0.18]);
    }
    function squat(q, width = 0.225, lean = 0.47) {
      const y = 0.957 - (width - 0.19) * 0.29;
      spine([0, y - (y - 0.49) * q, -0.225 * q], lean * q);
      for (const s of sides) foot(s, [s * width, 0.085, 0], [s * width * 2, 0, 1], [s * width * 1.6, 0, 1]);
    }
    function hinge(q, deep = false, width = 0.205) {
      spine([0, 0.951 - (deep ? 0.35 : 0.178) * q, -0.294 * q], (deep ? 1.09 : 1.16) * q);
      for (const s of sides) foot(s, [s * width, 0.085, 0], [s * 0.55, 0, 1]);
      body.yaw = 66;
    }
    spine([0, 0.953, 0]);
    if (one('squat', 'sumo-squat', 'double-front-squat', 'air-squat', 'tempo-air-squat', 'mobility-6')) {
      const wide = one('sumo-squat', 'mobility-6');
      const q = one('tempo-air-squat') ? pulse(t, 0, 0.61, 0.77, 1) : u;
      squat(q, wide ? 0.377 : 0.228, wide ? 0.21 : 0.48);
      if (one('squat')) goblet();
      else if (one('double-front-squat')) sides.forEach((s) => rack(s));
      else if (one('sumo-squat')) both(add(S, [0, -0.587, 0.085]));
      else for (const s of sides) hand(s, add(S, [s * 0.17, -0.55 + 0.58 * q, 0.18 + 0.45 * q]));
      body.yaw = wide ? 22 : 47;
    } else if (one('goblet-cossack', 'mobility-1', 'mobility-5')) {
      const q = u,
        low = one('mobility-1') ? 0.491 : 0.412;
      spine([(one('mobility-1') ? 0.316 : 0.347) * q, 0.807 + (low - 0.807) * q, -0.17 * q], 0.41 * q);
      for (const s of sides) foot(s, [s * 0.56, 0.085, 0], [s * 0.9, 0, 1], [s * 0.42, 0, 1]);
      if (one('goblet-cossack')) goblet();
      else {
        for (const s of sides) hand(s, add(S, [s * 0.046, -0.091, 0.275]));
        if (one('mobility-5')) {
          body.props.push([0.696, 0, 0.27, 1.42, 0.032]);
          hand(1, [0.696, 1.13, 0.27], [0.5, -1, 0]);
        }
      }
      body.yaw = -16;
    } else if (one('reverse-lunge-bw', 'goblet-reverse-lunge', 'tactical-lunge', 'mobility-0')) {
      const dynamic = one('mobility-0'),
        pass = one('tactical-lunge'),
        s = dynamic ? 1 : half;
      const r = dynamic ? t : step;
      const q = dynamic ? 1 - u : pulse(r, 0.06, 0.42, 0.58, 0.94);
      const stride = dynamic ? q : pulse(r, 0, 0.32, 0.68, 1);
      const lift = dynamic ? 1 - q : 0;
      spine([dynamic ? 0.073 * (1 - q) : 0, 0.949 - 0.428 * q, -0.36 * q], 0.17 * q);
      foot(s, [s * 0.17, 0.085, 0]);
      const arc = dynamic ? 0.19 * sin(PI * q) : 0.123 * sin(PI * stride);
      foot(
        -s,
        [-s * 0.17, 0.085 + 0.101 * stride + arc + 0.41 * lift, -0.942 * stride + 0.21 * lift],
        [-s * 0.16, 0, 1],
        [-s * 0.15 * (1 - stride), -0.74 * stride, 1],
      );
      if (one('goblet-reverse-lunge')) goblet();
      else if (pass) {
        const change = ramp(r, 0.35, 0.65);
        const grip = [s * (0.31 - 0.62 * change + 0.094 * q), S[1] - 0.603 + 0.143 * q, H[2] + 0.256 * q];
        for (const j of sides)
          hand(
            j,
            mix(
              add(limb(j).shoulder, [j * 0.107, -0.603, 0]),
              grip,
              j === s ? 1 - ramp(r, 0.5, 0.61) : ramp(r, 0.39, 0.5),
            ),
          );
        bell(grip);
      } else for (const j of sides) hand(j, add(S, [j * 0.06, -0.07, 0.26]));
      body.yaw = 59;
    } else if (one('kb-deadlift', 'kb-rdl', 'single-leg-rdl-bw')) {
      const deep = one('kb-deadlift');
      hinge(deep ? 1 - u : u, deep);
      if (one('single-leg-rdl-bw')) {
        const angle = u * 1.23;
        spine([0.1, 0.945 - 0.107 * u, -0.15 * u], angle);
        foot(1, [0.203, 0.085, 0]);
        foot(-1, off(limb(-1).hip, U, -0.856), Z, [0, -sin(angle), cos(angle)]);
      } else both(add(S, [0, -0.615, 0.035]));
    } else if (one('single-leg-calf-raise')) {
      spine([0, 0.958 + 0.092 * u, 0]);
      foot(1, [0.093, 0.085 + 0.092 * u, 0.025 * u], Z, [0, -0.65 * u, 1]);
      foot(-1, [-0.139, 0.28, -0.291]);
      body.props.push([0.664, 0, 0.205, 1.56, 0.032]);
      hand(1, [0.664, 1.37, 0.205]);
    } else if (one('swing', 'single-arm-swing', 'rotational-swing')) {
      const two = one('swing'),
        turn = one('rotational-swing') ? 0.82 * u : 0;
      // Ballistic rise follows the hip drive. Hinge only on returning to the pocket.
      const q = 1 - ramp(u, 0.015, 0.44);
      hinge(q, false, 0.258);
      if (turn) {
        const h = H;
        spine(h, 1.16 * q, turn * 0.51, 0, [cos(turn * 0.4), 0, -sin(turn * 0.4)]);
        for (const s of sides) foot(s, [s * 0.258, 0.085, 0], [s * 0.55, 0, 1]);
      }
      const a = -0.725 + 2.285 * u;
      const d = [sin(turn) * sin(a), -cos(a), cos(turn) * sin(a)];
      const grip = off(two ? S : off(S, R, 0.137 - 0.085 * q + 0.054 * turn), d, two ? 0.631 : 0.624);
      if (two) both(grip, d);
      else {
        hang(1, grip, d, X, [1, -1, -1]);
        hand(-1, add(limb(-1).shoulder, [-0.135, -0.534, -0.318 + 0.625 * u]), [-1, -0.15, -0.4]);
      }
      if (one('rotational-swing'))
        foot(1, [0.258, 0.085 + 0.064 * u, 0], [0.55 + turn, 0, 1], [sin(turn), -0.36 * u, cos(turn)]);
      body.yaw = one('rotational-swing') ? -35 : 65;
    } else if (
      one(
        'single-arm-clean',
        'two-hand-clean',
        'dead-clean',
        'bottoms-up-clean',
        'squat-clean',
        'snatch',
        'high-pull',
        'clean-and-press',
        'clean-thruster',
      )
    ) {
      const floor = one('dead-clean', 'bottoms-up-clean', 'squat-clean');
      const press = one('clean-and-press', 'clean-thruster');
      const pull = one('high-pull', 'snatch');
      const r = press ? pulse(t, 0, 0.305, 0.81, 1) : u;
      const q = 1 - ramp(r, 0, 0.57);
      hinge(q, floor, 0.24);
      // Keep the rack and face distinct throughout the catch and press.
      body.yaw = one('two-hand-clean') ? 54 : 21;
      const dip = one('clean-thruster')
        ? pulse(t, 0.3, 0.45, 0.46, 0.58)
        : one('squat-clean')
          ? pulse(r, 0.5, 0.75, 0.77, 0.98)
          : 0;
      if (dip) squat(dip, 0.24);
      const up = press
        ? pulse(t, one('clean-thruster') ? 0.505 : 0.378, 0.602, 0.686, 0.799)
        : one('snatch')
          ? ramp(r, 0.55, 0.96)
          : 0;
      const two = one('two-hand-clean');
      const receive = ramp(r, 0.39, 0.965);
      const angle = floor ? 0 : -0.71 * q + 0.42 * sin(PI * r);
      const start = add(S, [two ? 0 : 0.094, -0.609 * cos(angle), 0.61 * sin(angle)]);
      const end = add(S, [
        two ? 0 : 0.172 + 0.03 * up,
        (two ? -0.045 : 0.054) + 0.588 * up,
        0.205 - 0.17 * up,
      ]);
      if (pull) {
        end[1] += 0.055 * (1 - up);
        end[2] += 0.19 * (1 - up);
      }
      const grip = mix(start, end, receive);
      grip[2] += (pull ? 0.101 : 0.081) * sin(PI * r);
      let d = [sin(receive * 1.8), -cos(receive * 1.04), sin(angle) - 0.32 * receive];
      if (one('bottoms-up-clean')) d = [sin(PI * receive), -cos(PI * receive), 0];
      if (one('high-pull')) d = [0, -cos(angle), sin(angle)];
      if (two) both(grip, [0, -1, sin(angle)]);
      else
        hang(
          1,
          grip,
          d,
          receive < 0.001 ? X : unit([1 - receive, 0, receive]),
          pull ? [1, 1, -1] : [0.63, -1, -0.36],
        );
    } else if (
      one('strict-press-standing', 'push-press', 'half-kneeling-press', 'seated-strict-press', 'thruster')
    ) {
      const drive = one('push-press', 'thruster');
      if (drive) squat(pulse(t, 0, 0.235, 0.25, 0.48) * (one('thruster') ? 1 : 0.32));
      if (one('half-kneeling-press')) {
        spine([0, 0.522, 0]);
        foot(-1, [-0.158, 0.085, 0.452]);
        foot(1, [0.151, 0.155, -0.451], [0, -1, 1], [0, -0.44, 1]);
      }
      if (one('seated-strict-press')) {
        spine([0, 0.113, 0]);
        for (const s of sides) foot(s, [s * 0.376, 0.08, 0.834], [0, 1, 1], [0, 1, 0.15]);
        hand(-1, [-0.329, 0.05, -0.147], [0, 0, -1]);
      }
      rack(1, drive ? pulse(t, 0.337, 0.55, 0.655, 1) : u);
      body.yaw = 30;
    } else if (one('one-arm-row', 'suitcase-row', 'gorilla-row')) {
      const pair = one('gorilla-row');
      hinge(1, pair, 0.286);
      if (one('suitcase-row')) {
        foot(-1, [-0.211, 0.085, 0.256]);
        foot(1, [0.193, 0.085, -0.248]);
      }
      for (const s of sides) {
        const p = pair ? (s === half ? alternating : 0) : u;
        const grip = add(S, [s * (pair ? 0.135 : 0.254), -0.614 + 0.421 * p, -0.269 * p]);
        if (pair || s === 1) hang(s, grip, [0, -1, 0], Z, [s * 0.38, 0.16, -1]);
        else hand(s, [-0.2, 0.476, 0.164]);
      }
      body.yaw = pair ? 36 : 68;
    } else if (one('farmer-carry', 'suitcase-march', 'front-rack-march', 'toe-taps')) {
      const taps = one('toe-taps');
      const shift = sin(phase);
      spine([-0.057 * shift, 0.949 - 0.014 * cos(phase) ** 2, 0]);
      for (const s of sides) {
        const p = max(0, s * shift) ** 2;
        foot(s, [
          s * 0.159,
          0.085 + (taps ? 0.122 : one('farmer-carry') ? 0.163 : 0.375) * p,
          (taps ? 0.363 : 0.19) * p,
        ]);
        if (one('front-rack-march') && s === 1) rack(s);
        else if (one('farmer-carry') || (one('suitcase-march') && s === 1))
          hang(s, add(limb(s).shoulder, [s * 0.089, -0.637, 0.028 * shift]), undefined, Z);
        else hand(s, add(limb(s).shoulder, [s * 0.094, -0.492, -0.27 * shift * s]));
      }
      if (taps) bell([0, 0.245, 0.453]);
    } else if (one('windmill')) {
      spine([0.214 * u, 0.923 - 0.129 * u, -0.16 * u], 0.946 * u, -1.23, -1.25 * u);
      for (const s of sides) foot(s, [s * 0.327, 0.085, 0], [-0.3, 0, 1], [-0.6, 0, 1]);
      hang(1, off(limb(1).shoulder, Y, 0.644), [1, -0.62, 0], Z);
      hand(-1, off(limb(-1).shoulder, Y, -0.644));
      body.yaw = 25;
    } else if (one('halo', 'slingshot', 'figure-8', 'goblet-curl', 'overhead-triceps-extension')) {
      if (one('halo')) {
        const g = [0.302 * sin(phase), 1.558 - 0.168 * cos(phase), 0.275 * cos(phase)];
        const axis = [cos(phase), 0, -sin(phase)];
        for (const s of sides) hand(s, off(g, axis, 0.076 * s), [s, 1, -0.33]);
        bell(g, Y, axis);
      } else if (one('slingshot', 'figure-8')) {
        const eight = one('figure-8');
        if (eight) squat(0.68, 0.325, 0.85);
        const g = eight
          ? [0.442 * sin(phase), 0.542, 0.207 * sin(phase * 2)]
          : [0.365 * sin(phase), 0.938, 0.246 * cos(phase)];
        for (const s of sides) {
          const reach = ramp(s * sin(phase), -0.45, 0);
          hand(s, mix(add(S, [0.243 * s, -0.491, 0.028]), g, reach));
        }
        bell(g, [0, -1, 0], [cos(phase), 0, -sin(phase)]);
      } else if (one('goblet-curl')) {
        const angle = 0.18 + 2.18 * u;
        const g = add(S, [0, -0.291 - 0.298 * cos(angle), 0.095 + 0.298 * sin(angle)]);
        both(g);
      } else {
        const angle = 1.99 * u;
        const g = add(S, [0, 0.299 + 0.31 * cos(angle), -0.089 - 0.31 * sin(angle)]);
        for (const s of sides) hand(s, off(g, X, s * 0.065), [s * 0.17, 1, 0.56]);
        bell(g, [0, cos(angle), -sin(angle)]);
        body.yaw = 74;
      }
    } else ground();
    function ground() {
      if (
        one(
          'glute-bridge',
          'single-leg-glute-bridge',
          'single-arm-floor-press',
          'kb-pullover',
          'dead-bug-pullover',
          'kb-arm-bar',
          'dead-bug',
          'hollow-body-tuck',
          'reverse-crunch',
        )
      ) {
        const bridge = one('glute-bridge', 'single-leg-glute-bridge');
        const bug = one('dead-bug', 'dead-bug-pullover', 'reverse-crunch', 'hollow-body-tuck');
        const roll = one('kb-arm-bar') ? u * 1.35 : 0;
        const lift = bridge ? 0.319 * u : one('reverse-crunch') ? 0.156 * u : 0;
        const tuck = one('hollow-body-tuck') ? 0.21 + 0.04 * u : 0;
        const angle = Math.asin(lift / 0.54) - tuck;
        spine([0, 0.124 + lift + 0.159 * sin(roll), 0.54 * (cos(angle) - 1)], -PI / 2 - angle, 0, roll, [
          cos(roll),
          sin(roll),
          0,
        ]);
        for (const s of sides) {
          foot(s, [s * 0.157, 0.087, 0.518], Y);
          hand(s, [s * 0.445, 0.053, 0.012], [s, -0.04, 0.2]);
          if (bug) {
            const extend = one('dead-bug') && s === half ? alternating : 0;
            const a = extend * 1.19 - (one('reverse-crunch') ? 0.79 * u : 0);
            const k = add(limb(s).hip, [0, 0.445 * cos(a), 0.445 * sin(a)]);
            const ankle = add(k, [0, -0.435 * sin(extend * 0.4), 0.435 * cos(extend * 0.4)]);
            foot(s, ankle, Y, [0, 0.2, 1], k);
            if (one('dead-bug')) {
              const reach = s === -half ? alternating * 1.49 : 0;
              hand(s, add(limb(s).shoulder, [0, 0.644 * cos(reach), -0.644 * sin(reach)]));
            }
          }
        }
        if (one('single-leg-glute-bridge')) {
          foot(1, off(limb(1).hip, [0, 0.66, 0.751], 0.875), Y, [0, 0.94, 0.33]);
        } else if (one('single-arm-floor-press')) {
          const elbow = off(
            limb(1).shoulder,
            unit([0.22 * (1 - u), -0.042 + 0.352 * u, 0.218 * (1 - u)]),
            0.312,
          );
          const grip = off(elbow, Y, 0.333);
          hand(1, grip, X, elbow);
          bell(grip, [1, -0.63, 0], Z);
        } else if (one('kb-pullover', 'dead-bug-pullover')) {
          const a = 1.425 * u;
          both(add(S, [0, 0.62 * cos(a), -0.62 * sin(a)]), [0, cos(a), -sin(a)]);
        } else if (one('kb-arm-bar')) {
          hang(1, off(limb(1).shoulder, Y, 0.644), [1, -0.65, 0], Z);
          hand(-1, off(limb(-1).shoulder, Z, -0.644));
          limb(-1).hand[1] = max(0.056, limb(-1).hand[1]);
          foot(-1, [-0.14, 0.083, 0.852], Y, [0, 1, 0.1]);
          foot(1, [0.19 - 0.58 * u, 0.085, 0.425], Y);
        }
        body.yaw = 76;
        body.pitch = 21;
      } else if (one('half-get-up-press', 'tgu')) {
        const full = one('tgu');
        // Loaded arm is vertical. Roll, post the hand, clear the hips,
        // sweep the long leg, straighten the trunk, then stand.
        const sit = ramp(u, 0, full ? 0.31 : 0.58),
          sweep = full ? ramp(u, 0.363, 0.628) : 0;
        const tall = full ? ramp(u, 0.58, 0.775) : 0,
          stand = full ? ramp(u, 0.77, 1) : 0;
        const high = full ? pulse(u, 0.295, 0.418, 0.558, 0.72) : 0;
        const tilt =
          -PI / 2 +
          sit * 1.21 +
          tall * 0.361 -
          0.544 * high -
          (full ? 0.187 * pulse(u, 0.51, 0.604, 0.626, 0.682) : 0);
        spine(
          [
            -0.157 * high,
            0.125 +
              0.216 * high +
              0.388 * sweep * (1 - high) +
              (full ? 0.125 * pulse(u, 0.53, 0.617, 0.632, 0.728) : 0) +
              0.434 * stand,
            0.085 * sit + 0.44 * stand,
          ],
          tilt,
          0,
          0.64 * pulse(u, 0.012, 0.156, 0.53, 0.74),
        );
        foot(1, [0.19, 0.085, 0.538], [0.19, 1 - stand, 0.3 + stand]);
        const rear = mix([-0.18, 0.083, 0.85], [-0.16, 0.155, -0.35], sweep);
        rear[0] -= 0.648 * sin(PI * sweep);
        rear[1] += 0.121 * sin(PI * sweep);
        foot(
          -1,
          mix(rear, [-0.174, 0.085, 0.525], stand),
          [
            0.11 * sin(PI * sweep) - 0.88 * pulse(u, 0.5, 0.602, 0.626, 0.717),
            1 - 1.67 * sweep + stand,
            0.68 + stand,
          ],
          mix([0, 1, 0], [0, -0.51 + stand * 0.51, 1], sweep),
        );
        const post = mix(
          [-0.469, 0.061, -0.229],
          add(limb(-1).shoulder, [-0.14, -0.62, 0.06]),
          ramp(u, 0.545, 0.697) * (full ? 1 : 0),
        );
        const reach = sub(post, limb(-1).shoulder);
        hand(-1, len(reach) > 0.646 ? off(limb(-1).shoulder, unit(reach), 0.646) : post, [-1, -0.17, -1]);
        const p = full ? 1 : ramp(u, 0.62, 0.97);
        hang(
          1,
          add(limb(1).shoulder, [0.062 * (1 - p), 0.288 + 0.352 * p, 0.138 * (1 - p)]),
          [1, -0.6, 0],
          Z,
        );
        body.yaw = -53;
        body.pitch = 15;
      } else if (one('prone-w', 'prone-y', 'reverse-snow-angel')) {
        spine([0, 0.117, 0], PI / 2 - 0.056 * u);
        for (const s of sides) {
          foot(s, [s * 0.16, 0.081, -0.87], Z, [0, -0.19, -1]);
          const a = one('reverse-snow-angel') ? 2.89 - 2.45 * u : 0.56;
          const q = one('prone-w');
          const elbow = add(limb(s).shoulder, [
            s * (q ? 0.28 : 0.31 * sin(a)),
            0.067 * u,
            q ? -0.13 : 0.31 * cos(a),
          ]);
          hand(
            s,
            add(elbow, [s * (q ? 0.035 : 0.335 * sin(a)), 0.036 * u, q ? 0.333 : 0.335 * cos(a)]),
            X,
            elbow,
          );
        }
        body.yaw = 175;
        body.pitch = 64;
      } else if (one('chair-dip')) {
        spine([0, 0.627 - 0.235 * u, 0.17], 0.075);
        for (const s of sides) {
          foot(s, [s * 0.146, 0.085, 0.822], Y);
          hand(s, [s * 0.265, 0.546, 0], [s * 0.23, 0, -1]);
        }
        body.props.push([0, 0, -0.178, 0.493, 0.045, 0.38, 0.258]);
        body.yaw = 68;
      } else if (one('mobility-4', 'mobility-2', 'mobility-3')) {
        if (one('mobility-4')) {
          spine([0, 0.124, 0], -0.124);
          const roll = cos(phase) * 1.401;
          for (const s of sides) {
            hand(s, [s * 0.361, 0.052, -0.272]);
            foot(s, [s * 0.124, 0.078, 0.571], [sin(roll), cos(roll), 0.01], [0, 0.25, 1]);
          }
          body.yaw = 17;
          body.pitch = 31;
        } else if (one('mobility-2')) {
          spine([0, 0.384 + 0.423 * u, -0.147 - 0.115 * u], 1.143 + 0.707 * u);
          for (const s of sides) {
            foot(s, [s * 0.278, 0.085, 0], [s * 0.83, 0, 1]);
            hand(s, [s * 0.131, 0.046, 0.342], [s, 0, -0.62]);
          }
          body.yaw = 55;
        } else {
          spine([0, 0.862, 0], 2.08);
          for (const s of sides) {
            hand(s, [s * 0.202, 0.046, 0.732]);
            const q = s === 1 ? u : 1 - u;
            foot(s, [s * 0.141, 0.079 + 0.143 * q, -0.352 + 0.104 * q], [0, 0, 1], [0, -0.75 * q, 1]);
          }
          body.yaw = 62;
        }
      } else if (one('bird-dog', 'bear-plank-shoulder-tap')) {
        const bird = one('bird-dog');
        spine([0, bird ? 0.505 : 0.569, 0], bird ? 1.217 : 1.34);
        const extend = pulse(step, 0, 0.447, 0.554, 1);
        for (const s of sides) {
          let wrist = [s * 0.2, 0.051, 0.562];
          if (s === half) {
            wrist = mix(
              wrist,
              bird
                ? off(limb(s).shoulder, [0, 0.134, 0.991], 0.647)
                : add(limb(-s).shoulder, [0, -0.047, 0.062]),
              extend,
            );
            wrist[2] += 0.171 * sin(PI * extend);
          }
          hand(s, wrist, [s, -0.2, -1]);
          const ankle = [s * 0.147, bird ? 0.087 : 0.17, -0.431];
          const sweep = bird && s === -half ? extend : 0;
          const k = add(limb(s).hip, [0, -0.445 * cos(sweep * 1.69), -0.445 * sin(sweep * 1.69)]);
          const heel = bird
            ? off(k, [0, 0.072 * (1 - sweep), -sqrt(1 - (0.072 * (1 - sweep)) ** 2)], 0.435)
            : off(k, unit(sub(ankle, k)), 0.435);
          foot(s, heel, Z, bird ? [0, -0.08, -1] : [0, -0.74, 1], k);
        }
        body.yaw = bird ? 66 : 34;
        body.pitch = 20;
      } else if (one('side-plank')) {
        const slope = 0.28 + 0.008 * u;
        spine([0, 0.408 + 0.005 * u, 0], PI / 2 - slope, 0, PI / 2, [0, -cos(slope), sin(slope)]);
        for (const s of sides) foot(s, [s * 0.132, 0.104, -0.735], [1, 0.6, 0], [-1, 0, -0.45]);
        const elbow = off(limb(1).shoulder, Y, -0.312);
        hand(1, off(elbow, X, 0.335), X, elbow);
        hand(-1, off(limb(-1).shoulder, Y, 0.646));
        body.yaw = 83;
        body.pitch = 14;
      } else {
        const incline = id.startsWith('incline-'),
          narrow = id.includes('close-grip');
        const low = one('forearm-plank'),
          row = one('renegade-row'),
          offset = one('offset-kb-push-up');
        const drag = one('push-up-kb-drag'),
          climber = one('mountain-climber'),
          pike = one('pike-press');
        if (
          !low &&
          !row &&
          !offset &&
          !drag &&
          !climber &&
          !pike &&
          !id.includes('push-up') &&
          !one('high-plank-plus')
        )
          throw Error('Missing 3D pose ' + id);
        const push = drag
          ? pulse(step, 0, 0.23, 0.27, 0.46)
          : one('high-plank-plus')
            ? 0.11 * u
            : low || row || climber
              ? 0
              : u;
        const height = incline ? 0.484 : row ? 0.202 : 0;
        const chest = low ? 0.381 + 0.008 * u : 0.685 + height - (incline ? 0.311 : 0.396) * push;
        const tilt = Math.acos((chest - 0.159) / 1.408);
        const pivot = [0, 0.159, -0.821];
        spine(
          pike
            ? [0, 0.728 - 0.052 * u, 0.015 + 0.094 * u]
            : add(pivot, [0, 0.868 * cos(tilt), 0.868 * sin(tilt)]),
          pike ? 1.99 + 0.348 * u : tilt,
        );
        for (const s of sides) {
          let ankle = off(pike ? [0, 0.159, -0.576] : pivot, X, s * (drag || row ? 0.236 : 0.127));
          if (climber && s === half) ankle = add(ankle, [0, 0.157 * alternating, 0.805 * alternating]);
          foot(s, ankle, [0, -1, 0.45], [0, -0.86, 1]);
          const width = narrow ? 0.103 : 0.263;
          const base = [s * width, 0.047 + height, incline ? 0.238 : row ? 0.384 : 0.521];
          if (pike) base[2] = 0.615;
          if (offset && s === 1) {
            base[1] = 0.244;
            bell(base);
          }
          if (row) {
            const p = s === half ? alternating : 0;
            hang(s, add(base, [0, 0.396 * p, -0.254 * p]), undefined, Z, [s * 0.22, 1, -1]);
          } else if (low) {
            const e = off(limb(s).shoulder, Y, -0.313);
            hand(s, off(e, Z, 0.335), X, e);
          } else if (drag && s === half) {
            const grab = pulse(step, 0.43, 0.603, 0.816, 0.992);
            const grip = [s * (-0.225 + 0.45 * ramp(step, 0.604, 0.813)), 0.244, 0.317];
            hand(s, mix(base, grip, grab), [s * 0.65, 0.23, -1]);
            bell(grip);
          } else hand(s, base, [s * (narrow ? 0.145 : 0.65), 0.23, -1]);
        }
        if (incline) body.props.push([0, 0, 0.311, 0.484, 0.038, 0.44, 0.192]);
        body.yaw = drag || row || offset ? 42 : 66;
        body.pitch = drag ? 30 : 14;
      }
    }
    for (const s of sides) {
      const l = limb(s);
      l.knee ||= joint(l.hip, l.ankle, l.kneePole, 0.445, 0.435);
      l.elbow ||= joint(l.shoulder, l.hand, l.elbowPole, 0.312, 0.336);
    }
    body.headUp = U;
    if (one('glute-bridge', 'single-leg-glute-bridge', 'reverse-crunch')) body.headUp = [0, 0, -1];
    if (one('tgu', 'half-get-up-press', 'kb-arm-bar')) body.headUp = unit(mix(U, F, 0.157));
    return body;
  }
  // Each solid is an oriented ellipsoid. Anatomical landmarks and material
  // boundaries are shared by every pose. Equipment is attached at the grip.
  const skin = [219, 153, 112],
    hair = [237, 224, 204],
    shirt = [232, 24, 47],
    trim = [255, 245, 220],
    shorts = [161, 17, 39],
    tights = [41, 58, 81],
    shoes = [147, 30, 41],
    sole = [74, 89, 109],
    teal = [255, 181, 39],
    iron = [111, 63, 24],
    steel = [250, 197, 97],
    white = [242, 244, 238];
  function model(pose, mirror) {
    const { pelvis: H, chest: S, up: U, right: R, front: F } = pose;
    const solids = [];
    const flip = (a) => (mirror ? [-a[0], a[1], a[2]] : a);
    function oval(center, w, h, d, color, up = Y, side = X) {
      const v = unit(up),
        r = perpendicular(side, v),
        f = cross(r, v);
      solids.push([flip(center), flip(mul(r, w)), flip(mul(v, h)), flip(mul(f, d)), color]);
    }
    function ball(a, r, color) {
      oval(a, r, r, r, color);
    }
    function bone(a, b, w, color, depth = w, side = X, cap = 0.53) {
      const delta = sub(b, a);
      if (len(delta) > 0.001) oval(mix(a, b, 0.5), w, len(delta) / 2 + w * cap, depth, color, delta, side);
    }
    function tube(a, b, w, color) {
      bone(a, b, w, color, w, X, 1.8);
      ball(a, w, color);
      ball(b, w, color);
    }
    // Pelvis, waist, rib cage, shoulders and neck.
    oval(H, 0.184, 0.146, 0.132, shorts, U, pose.hips);
    oval(off(H, U, 0.115), 0.153, 0.056, 0.117, shorts, U, R);
    oval(off(H, U, 0.255), 0.155, 0.238, 0.121, shirt, U, R);
    oval(off(H, U, 0.395), 0.192, 0.209, 0.134, shirt, U, R);
    oval(off(H, U, 0.515), 0.229, 0.089, 0.111, shirt, U, R);
    const headUp = pose.headUp,
      headFront = cross(R, headUp);
    const neck = off(S, headUp, 0.13);
    bone(S, neck, 0.063, skin);
    oval(off(S, U, 0.056), 0.096, 0.029, 0.092, trim, U, R);
    // Head points along the spine. The nose, hairline and ears make
    // orientation readable in profile even at workout scale.
    const head = off(off(S, headUp, 0.227), headFront, 0.029);
    oval(head, 0.093, 0.122, 0.106, skin, headUp, R);
    oval(off(off(head, headUp, -0.043), headFront, 0.032), 0.076, 0.084, 0.085, skin, headUp, R);
    oval(off(off(head, headUp, 0.058), headFront, -0.018), 0.099, 0.087, 0.111, hair, headUp, R);
    oval(off(off(head, headUp, 0.099), headFront, 0.021), 0.095, 0.055, 0.101, hair, headUp, R);
    oval(off(off(head, headUp, 0.01), headFront, -0.062), 0.09, 0.092, 0.069, hair, headUp, R);
    // Attach the cap and beard in head coordinates, even on the floor.
    const face = (x, y, z) => off(off(off(head, R, x), headUp, y), headFront, z);
    const hat = (x, y, z, w, h, d, c) => oval(face(x, y, z), w, h, d, c, headUp, R);
    hat(0, 0.122, -0.015, 0.116, 0.102, 0.127, shirt);
    bone(face(0.012, 0.178, -0.02), face(0.147, 0.154, -0.056), 0.06, shirt, 0.065, headUp);
    hat(0.144, 0.125, -0.056, 0.034, 0.064, 0.039, shirt);
    ball(face(0.153, 0.074, -0.056), 0.044, trim);
    hat(0, 0.069, 0, 0.127, 0.039, 0.14, white);
    hat(0, -0.074, 0.054, 0.099, 0.085, 0.087, hair);
    hat(0, -0.123, 0.091, 0.069, 0.069, 0.058, white);
    const belt = off(H, U, 0.115);
    oval(belt, 0.176, 0.057, 0.14, tights, U, R);
    oval(off(belt, F, 0.136), 0.051, 0.039, 0.013, teal, U, R);
    oval(off(belt, F, 0.148), 0.028, 0.018, 0.005, tights, U, R);
    for (const y of [0.23, 0.31, 0.39]) ball(off(off(H, U, y), F, y === 0.23 ? 0.121 : 0.131), 0.016, teal);
    for (const s of sides) {
      hat(0.09 * s, -0.014, 0, 0.018, 0.027, 0.019, skin);
      hat(0.04 * s, 0.023, 0.097, 0.027, 0.009, 0.012, white);
      hat(0.04 * s, 0.001, 0.097, 0.009, 0.012, 0.009, tights);
      hat(0.06 * s, -0.033, 0.085, 0.024, 0.021, 0.015, [234, 117, 95]);
      hat(0.059 * s, -0.089, 0.084, 0.043, 0.062, 0.047, white);
      bone(face(0.004 * s, -0.042, 0.132), face(0.061 * s, -0.065, 0.125), 0.019, trim);
      ball(face(0, -0.023, 0.116), 0.023, [244, 142, 107]);
      const { hip, knee, ankle, toe, shoulder, elbow, hand } = pose.limbs[s];
      const hem = mix(hip, knee, 0.55),
        calf = mix(knee, ankle, 0.32);
      bone(hip, knee, 0.091, tights, 0.088, R, 1.18);
      bone(hip, hem, 0.11, shorts, 0.116, R, 0.78);
      oval(hem, 0.094, 0.019, 0.092, sole, sub(knee, hip), R);
      ball(knee, 0.068, tights);
      bone(knee, ankle, 0.06, tights, 0.057, R, 1.35);
      oval(calf, 0.071, 0.149, 0.076, tights, sub(knee, ankle), R);
      bone(mix(knee, ankle, 0.81), ankle, 0.052, shoes);
      // Build a right-handed shoe frame even when the toes are vertical.
      const f = unit(toe),
        r = perpendicular(abs(f[0]) > 0.94 ? Z : X, f),
        up = cross(f, r);
      const foot = off(ankle, up, -0.026);
      foot[1] = max(foot[1], 0.026 + 0.035 * up[1] - 0.054 * f[1] + abs(f[1]) * 0.143);
      const mid = off(foot, f, 0.054);
      oval(mid, 0.067, 0.052, 0.144, shoes, up, r);
      oval(off(mid, up, -0.035), 0.069, 0.023, 0.15, sole, up, r);
      oval(off(foot, f, -0.031), 0.062, 0.061, 0.061, shoes, up, r);
      oval(off(mid, up, 0.035), 0.051, 0.021, 0.063, sole, up, r);
      for (const z of [0.054, 0.081, 0.108]) {
        const lace = off(off(foot, f, z), up, 0.054);
        bone(off(lace, r, -0.039), off(lace, r, 0.039), 0.005, white);
      }
      const sleeve = mix(shoulder, elbow, 0.258);
      bone(shoulder, elbow, 0.061, skin, 0.061, R, 1.09);
      ball(shoulder, 0.077, shirt);
      bone(shoulder, sleeve, 0.077, shirt, 0.078, R, 0.62);
      oval(sleeve, 0.074, 0.014, 0.074, trim, sub(elbow, shoulder), R);
      ball(elbow, 0.048, skin);
      bone(elbow, hand, 0.046, skin, 0.045, R, 1.19);
      bone(elbow, mix(elbow, hand, 0.56), 0.052, skin, 0.052, R, 1.02);
      const wrist = mix(elbow, hand, 0.828);
      oval(wrist, 0.043, 0.034, 0.043, shorts, sub(hand, elbow), R);
      oval(hand, 0.044, 0.061, 0.043, skin, sub(hand, elbow), R);
      ball(off(hand, R, -s * 0.032), 0.023, skin);
    }
    for (const { grip, axis, down } of pose.bells) {
      const center = off(grip, down, 0.142);
      oval(center, 0.107, 0.099, 0.103, teal, down, axis);
      oval(off(center, down, 0.087), 0.064, 0.014, 0.065, iron, down, axis);
      for (const s of sides) {
        const a = off(grip, axis, s * 0.064);
        const b = off(off(grip, axis, s * 0.087), down, 0.027);
        tube(a, b, 0.016, steel);
        tube(b, off(center, axis, 0.069 * s), 0.017, iron);
        const badge = off(center, cross(axis, down), 0.099 * s);
        oval(badge, 0.04, 0.038, 0.007, iron, down, axis);
      }
      tube(off(grip, axis, -0.064), off(grip, axis, 0.064), 0.016, steel);
    }
    for (const [x, y, z, h, r, w, d] of pose.props) {
      if (!w) tube([x, y, z], [x, h, z], r, steel);
      else {
        for (const s of sides)
          for (const j of sides) {
            const base = [s * w * 0.84, 0, z + d * j * 0.8];
            tube(base, off(base, Y, h - 0.052), r * 0.62, steel);
          }
        for (let i = -5; i <= 5; i++)
          tube([x - w, h - r, z + (d * i) / 5], [x + w, h - r, z + (d * i) / 5], r, iron);
      }
    }
    return solids;
  }

  // Orthographic object-space ray casting. Project each quadric, solve
  // the near surface, then shade its analytic normal into a shared Z buffer.
  function camera(yaw, pitch) {
    const a = (yaw * PI) / 180,
      b = (pitch * PI) / 180;
    const axes = [
      [cos(a), 0, -sin(a)],
      [sin(a) * sin(b), -cos(b), cos(a) * sin(b)],
      [sin(a) * cos(b), sin(b), cos(a) * cos(b)],
    ];
    return (p) => axes.map((axis) => dot(p, axis));
  }
  function project(solid, view) {
    const [center, a, b, c, color] = solid;
    const [x, y, z] = view(center),
      A = view(a),
      B = view(b),
      C = view(c);
    const covariance = (i, j) => A[i] * A[j] + B[i] * B[j] + C[i] * C[j];
    const xx = covariance(0, 0),
      xy = covariance(0, 1),
      yy = covariance(1, 1);
    const xz = covariance(0, 2),
      yz = covariance(1, 2),
      det = xx * yy - xy * xy;
    const p = (xz * yy - yz * xy) / det,
      q = (yz * xx - xz * xy) / det;
    return {
      x,
      y,
      z,
      color,
      w: sqrt(xx),
      h: sqrt(yy),
      p,
      q,
      depth: sqrt(max(0, covariance(2, 2) - p * xz - q * yz)),
      aa: yy / det,
      bb: -xy / det,
      cc: xx / det,
    };
  }

  // Fit once across the whole repetition. No camera pumping between keys.
  const boundsCache = new Map();
  function bounds(profile, yaw, pitch) {
    const key = [profile.id, profile.mirror, yaw, pitch].join('/');
    if (boundsCache.has(key)) return boundsCache.get(key);
    const view = camera(yaw, pitch);
    let left = Infinity,
      top = Infinity,
      right = -Infinity,
      bottom = -Infinity;
    for (let i = 0; i < 24; i++) {
      const p = frame(profile, i / 24);
      const include = (point, r) => {
        const [x, y] = view(profile.mirror ? [-point[0], point[1], point[2]] : point);
        left = min(left, x - r);
        right = max(right, x + r);
        top = min(top, y - r);
        bottom = max(bottom, y + r);
      };
      include(off(p.chest, p.headUp, 0.227), 0.248);
      include(p.pelvis, 0.19);
      for (const l of Object.values(p.limbs)) {
        for (const k of ['shoulder', 'elbow', 'hand', 'knee', 'ankle']) include(l[k], 0.088);
        include(off(l.ankle, unit(l.toe), 0.199), 0.06);
      }
      for (const b of p.bells) include(off(b.grip, b.down, 0.142), 0.118);
      for (const [x, y, z, h, r, w, d] of p.props) {
        include([x, h, z], r);
        include([x, 0, z], r);
        if (w)
          for (const s of sides)
            for (const j of sides) {
              include([x + s * w, 0, z + d * j], r);
              include([x + s * w, h, z + d * j], r);
            }
      }
    }
    const box = {
      cx: (left + right) / 2,
      cy: (top + bottom) / 2,
      size: max(1.38, right - left, bottom - top) * 1.063,
    };
    boundsCache.set(key, box);
    return box;
  }
  function paint(instance, pose) {
    const { canvas, profile, angle } = instance;
    const yaw = (angle ?? pose.yaw) * (profile.mirror ? -1 : 1);
    const pitch = angle == null ? pose.pitch : angle === 0 ? 10 : angle === 180 ? 23 : 9;
    const view = camera(yaw, pitch),
      { cx, cy, size } = bounds(profile, yaw, pitch);
    const N = canvas.width,
      k = N / size;
    const { image, depth, ctx } = instance,
      pixels = image.data;
    pixels.fill(0);
    depth.fill(-Infinity);
    for (const solid of model(pose, profile.mirror)) {
      const obj = project(solid, view);
      const { p, q, aa, bb, cc, depth: h, color } = obj;
      const x0 = N * 0.5 + k * (obj.x - cx),
        y0 = N * 0.5 + k * (obj.y - cy);
      const left = max(0, Math.ceil(x0 - k * obj.w)),
        right = min(N - 1, Math.floor(x0 + k * obj.w));
      const top = max(0, Math.ceil(y0 - k * obj.h)),
        bottom = min(N - 1, Math.floor(y0 + k * obj.h));
      for (let y = top; y <= bottom; y++) {
        const dy = (y - y0) / k,
          dy2 = dy * dy * cc,
          bdy = bb * dy,
          base = obj.z + q * dy;
        for (let x = left; x <= right; x++) {
          const dx = (x - x0) / k,
            v = 1 - (aa * dx + 2 * bdy) * dx - dy2;
          if (v <= 0) continue;
          const root = sqrt(v),
            z = base + p * dx + h * root,
            i = y * N + x;
          if (z <= depth[i]) continue;
          depth[i] = z;
          const nx = ((aa * dx + bdy) * h) / root - p,
            ny = ((bb * dx + cc * dy) * h) / root - q;
          const nz = 1 / sqrt(1 + nx * nx + ny * ny);
          const light = max(0, (0.58 - 0.45 * nx - 0.675 * ny) * nz);
          const edge = max(0, (0.87 * nx - 0.42 * ny - 0.21) * nz);
          const power = 0.495 + 0.61 * light - 0.073 * ny * nz;
          // Evaluate the specular exponent with multiplies in this per-pixel loop.
          const spec = max(0, (0.89 - 0.23 * nx - 0.39 * ny) * nz);
          const s2 = spec * spec, s4 = s2 * s2, s8 = s4 * s4;
          const shine = 44 * s8 * s8 * s4 * s2 + 93 * edge * edge * edge;
          const j = i * 4;
          pixels[j] = color[0] * power + shine * 0.87;
          pixels[j + 1] = color[1] * power + shine;
          pixels[j + 2] = color[2] * power + shine * 1.12;
          pixels[j + 3] = 255;
        }
      }
    }
    // Local contact shading under overlapping limbs.
    const dx = Math.round(0.021 * k),
      dy = dx * N;
    const samples = [dx, -dx, dy, -dy, dx + dy, dx - dy, -dx + dy, -dx - dy];
    for (let i = 0; i < depth.length; i++) {
      if (depth[i] === -Infinity) continue;
      let occlusion = 0;
      for (let j = 0; j < 8; j++) {
        const d = depth[i + samples[j]] - depth[i];
        if (d > 0.019 && d < 0.266) occlusion += 0.064;
      }
      if (occlusion) for (let j = i * 4; j < i * 4 + 3; j++) pixels[j] *= 1 - occlusion;
    }
    instance.buffer.putImageData(image, 0, 0);
    ctx.clearRect(0, 0, N, N);
    // Ground-plane markings stay fixed to the world, not to the athlete.
    const floor = (point) => {
      const [x, y] = view(point);
      return [N * 0.5 + k * (x - cx), N * 0.5 + k * (y - cy)];
    };
    const [x, y] = floor([0, 0, 0]);
    if (!instance.hero) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(k, k * sin((pitch * PI) / 180));
      const radius = 0.419 * size;
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      grad.addColorStop(0, '#47565b77');
      grad.addColorStop(1, '#42546100');
      ctx.fillStyle = grad;
      ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius);
      ctx.lineWidth = 0.009;
      ctx.strokeStyle = '#91b6ba52';
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.91, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }
    for (const l of Object.values(pose.limbs))
      for (const point of [l.ankle, l.hand, l.knee, l.shoulder, pose.pelvis]) {
        if (point[1] > 0.33) continue;
        const [px, py] = floor([(profile.mirror ? -1 : 1) * point[0], 0, point[2]]);
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(k * 0.222, k * 0.063);
        const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        shadow.addColorStop(0, 'rgba(0,0,0,' + (0.82 - point[1] * 2) + ')');
        shadow.addColorStop(1, '#0000');
        ctx.fillStyle = shadow;
        ctx.fillRect(-1, -1, 2, 2);
        ctx.restore();
      }
    ctx.drawImage(instance.buffer.canvas, 0, 0);
  }
  const instances = new Map();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0,
    previous = 0;
  function draw(instance) {
    const pose = frame(instance.profile, instance.progress);
    paint(instance, pose);
    instance.onFrame?.(instance.progress);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = previous = 0;
  }
  function active(i) {
    return !i.paused && i.canvas.isConnected && i.canvas.getClientRects().length;
  }
  function run() {
    if (raf || document.hidden || reduced.matches) return;
    if ([...instances.values()].some(active)) raf = requestAnimationFrame(tick);
    else previous = 0;
  }
  function tick(now) {
    raf = 0;
    const dt = previous ? min(80, now - previous) : 0;
    previous = now;
    for (const [container, i] of instances) {
      if (!container.isConnected || !container.contains(i.canvas)) {
        instances.delete(container);
        continue;
      }
      if (!active(i)) continue;
      i.progress = (i.progress + (dt * i.speed) / period(i.profile.id)) % 1;
      draw(i);
    }
    run();
  }
  function destroy(container) {
    if (container) instances.delete(container);
    else instances.clear();
    if (!instances.size) stop();
  }
  function createStage(profile, n) {
    const canvas = document.createElement('canvas'),
      layer = document.createElement('canvas');
    // Limit raster cost on small displays while keeping edges smooth.

    canvas.width = canvas.height = layer.width = layer.height = n;
    canvas.className = 'motion-v2-stage athlete-3d';
    canvas.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;min-width:0';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', profile.name + ' · 3D');
    const ctx = canvas.getContext('2d'),
      buffer = layer.getContext('2d');
    if (!ctx || !buffer) return false;
    const i = {
      canvas,
      ctx,
      buffer,
      profile,
      progress: 0,
      speed: 1,
      angle: null,
      depth: new Float32Array(n * n),
      image: buffer.createImageData(n, n),
    };
    return i;
  }

  // The postcard runs on its own clock, independent of exercise playback.
  const north = document.querySelector('#north');
  if (north) {
    const actor = createStage(resolve('Press (droite)'), matchMedia('(max-width:780px)').matches ? 340 : 420);
    if (actor) {
      actor.angle = 24;
      actor.hero = true;
      north.append(actor.canvas);
      north.addEventListener('winter-frame', (e) => {
        actor.progress = (e.detail / 4700 + 0.11) % 1;
        draw(actor);
      });
      draw(actor);
    }
  }
  function mount(container, name) {
    const profile = resolve(name);
    if (!profile || !container) return false;
    const old = instances.get(container);
    if (old?.profile === profile && container.contains(old.canvas)) {
      run();
      return true;
    }
    const n = container.id === 'demonstration' ? 540 : container.id === 'seq-visual' ? 300 : 400;
    const i = createStage(profile, n);
    if (!i) return false;
    const { canvas } = i;
    draw(i);
    container.replaceChildren(canvas);
    instances.set(container, i);
    run();
    return true;
  }
  function playback(container, changes) {
    const i = instances.get(container);
    if (!i) return;
    for (const key of ['paused', 'speed', 'angle', 'onFrame']) if (key in changes) i[key] = changes[key];
    if ('otherSide' in changes) {
      const initial = resolve(i.profile.name);
      i.profile = changes.otherSide ? { ...initial, mirror: !initial.mirror } : initial;
    }
    if ('progress' in changes) i.progress = clip(changes.progress);
    if ('progress' in changes || 'angle' in changes || 'otherSide' in changes) draw(i);
    run();
  }
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return run();
    stop();
    for (const i of instances.values()) {
      i.progress = 0;
      draw(i);
    }
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : run()));
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', run);
  window.KettlebellMotionV2 = Object.freeze({
    enabled: true,
    mount,
    update: mount,
    destroy,
    playback,
    canonicalProfiles: Object.freeze([...new Set(catalog.map((row) => row[1]))]),
    appExerciseNames: Object.freeze([...profiles.keys()]),
    mapName: (name) => resolve(name)?.id || null,
    expectedBellCount: (name) => resolve(name)?.count ?? null,
    sample: (name, t) => frame(resolve(name), clip(t)),
    snapshot: () => ({ enabled: true, mounted: instances.size, reducedMotion: reduced.matches }),
  });
})();
