export default `# 无穿模双发鸭翼战斗机：机身、翼面与挂载布尔融合为一个主壳体
airframe_color = (0.42, 0.48, 0.53)
dark = (0.14, 0.17, 0.20)
steel = (0.52, 0.56, 0.60)
glass = (0.03, 0.13, 0.24)
gold = (0.94, 0.65, 0.16)

# 主结构零件（最终会融合，不会互相穿插）
_fuselage = revolve([
    (0.00, -2.95), (0.44, -2.95), (0.53, -2.42), (0.61, -1.48),
    (0.66, -0.25), (0.63, 0.65), (0.54, 1.45), (0.42, 2.05),
    (0.36, 2.45), (0.00, 2.45)
  ], segs=16)
  | scale(0.72, 1.04, 1.0)
  | rot(0, 90, 0)

_wing_r = extrude2d([
    (1.72, 0.34), (-1.40, 2.61), (-2.02, 2.46), (-1.12, 0.34)
  ], -0.060, 0.060) | bevel(horizontal, 0.040, segs=1)
_wing_l = extrude2d([
    (1.72, -0.34), (-1.12, -0.34), (-2.02, -2.46), (-1.40, -2.61)
  ], -0.060, 0.060) | bevel(horizontal, 0.040, segs=1)

_canard_r = extrude2d([
    (2.00, 0.31), (0.94, 1.13), (0.63, 1.08), (1.15, 0.31)
  ], -0.045, 0.045) | bevel(horizontal, 0.032, segs=1) | move(0, 0, 0.04)
_canard_l = extrude2d([
    (2.00, -0.31), (1.15, -0.31), (0.63, -1.08), (0.94, -1.13)
  ], -0.045, 0.045) | bevel(horizontal, 0.032, segs=1) | move(0, 0, 0.04)

_tail_r = extrude2d([
    (-1.62, 0.34), (-2.72, 1.25), (-3.21, 1.20), (-2.52, 0.34)
  ], -0.050, 0.050) | bevel(horizontal, 0.034, segs=1) | move(0, 0, 0.02)
_tail_l = extrude2d([
    (-1.62, -0.34), (-2.52, -0.34), (-3.21, -1.20), (-2.72, -1.25)
  ], -0.050, 0.050) | bevel(horizontal, 0.034, segs=1) | move(0, 0, 0.02)

_fin_r = extrude2d([
    (-1.18, 0.0), (-2.60, 1.13), (-2.94, 1.04), (-2.63, 0.0)
  ], -0.055, 0.055) | bevel(horizontal, 0.034, segs=1)
  | rot(90, 0, 0) | rot(-18, 0, 0) | move(0, 0.39, 0.27)
_fin_l = extrude2d([
    (-1.18, 0.0), (-2.60, 1.13), (-2.94, 1.04), (-2.63, 0.0)
  ], -0.055, 0.055) | bevel(horizontal, 0.034, segs=1)
  | rot(90, 0, 0) | rot(18, 0, 0) | move(0, -0.39, 0.27)

_intake_r = box(1.35, 0.43, 0.44) | bevel(vertical, 0.10, segs=2) | move(0.88, 0.61, -0.19)
_intake_l = box(1.35, 0.43, 0.44) | bevel(vertical, 0.10, segs=2) | move(0.88, -0.61, -0.19)

# 翼尖弹体与主壳体融合，避免悬浮和穿插
_missile_r = cyl(0.060, 1.10, segs=10, axis=x) | move(-1.72, 2.55, -0.035)
_missile_l = cyl(0.060, 1.10, segs=10, axis=x) | move(-1.72, -2.55, -0.035)

# 将机身、翼面和进气道布尔融合成单一水密主壳体
airframe = _fuselage
  | add(_wing_r) | add(_wing_l)
  | add(_canard_r) | add(_canard_l)
  | add(_tail_r) | add(_tail_l)
  | add(_fin_r) | add(_fin_l)
  | add(_intake_r) | add(_intake_l)
  | add(_missile_r) | add(_missile_l)
  | cut(box(0.78, 0.27, 0.24, at=(1.38, 0.61, -0.19)))
  | cut(box(0.78, 0.27, 0.24, at=(1.38, -0.61, -0.19)))

# 座舱：先在主壳体挖出完全匹配的座舱窝，再嵌入独立座舱盖
_canopy_shape = sphere(0.46, segs=18, rings=10)
  | scale(1.55, 0.60, 0.53)
  | move(1.48, 0, 0.49)
airframe = airframe | cut(_canopy_shape) | mat("airframe", color=airframe_color, metallic=0.58, roughness=0.34)
canopy = _canopy_shape | mat("canopy", color=glass, metallic=0.66, roughness=0.10)

# 雷达罩与机身端面贴合，不插入机身
radome = cone(0.36, 0.012, 1.05, segs=16)
  | scale(0.72, 1.04, 1.0) | rot(0, 90, 0) | move(2.975, 0, 0)
  | mat("radome", color=dark, roughness=0.28)

# 两个中空喷口与机身尾部端面贴合
nozzle_r = pipe(0.255, 0.185, 0.70, segs=14)
  | scale(0.75, 1.0, 1.0) | rot(0, 90, 0) | move(-3.30, 0.31, -0.06)
  | mat("nozzle_r", color=steel, metallic=0.90, roughness=0.22)
nozzle_l = pipe(0.255, 0.185, 0.70, segs=14)
  | scale(0.75, 1.0, 1.0) | rot(0, 90, 0) | move(-3.30, -0.31, -0.06)
  | mat("nozzle_l", color=steel, metallic=0.90, roughness=0.22)

# 金色导引头与翼尖弹体端面贴合
tip_r = cone(0.060, 0.0, 0.25, segs=10)
  | rot(0, 90, 0) | move(-1.045, 2.55, -0.035)
  | mat("tip_r", color=gold, metallic=0.78, roughness=0.22)
tip_l = cone(0.060, 0.0, 0.25, segs=10)
  | rot(0, 90, 0) | move(-1.045, -2.55, -0.035)
  | mat("tip_l", color=gold, metallic=0.78, roughness=0.22)
`;
