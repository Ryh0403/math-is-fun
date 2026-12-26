window.SITE_DATA.questions = [
  {
    id: '2007-tianjin-li-12', year: 2007, paper: '天津卷 · 理科', number: '12', chapter: 'sphere', subtype: '长方体外接球',
    statement: ['一个长方体的各顶点均在同一球的球面上，且一个顶点上的三条棱的长分别为 \\(1,2,3\\)，则此球的表面积为________。'],
    figure: { preset: 'sphereBox', params: { dimensions: [1, 2, 3] }, view: { azimuth: 40, elevation: 22 }, title: '棱长为1、2、3的长方体及其外接球' },
    figureCaption: '按棱长 1、2、3 建模；球心为长方体中心，八个顶点均在球面上。',
    solution: [
      '设球半径为 \\(R\\)。长方体的八个顶点共球，球心位于体对角线中点，因此体对角线等于球的直径。',
      '由空间勾股定理，\\(2R=\\sqrt{1^2+2^2+3^2}=\\sqrt{14}\\)。',
      '球的表面积 \\(S=4\\pi R^2=\\pi(2R)^2=14\\pi\\)。'
    ],
    answer: '\\(14\\pi\\)。',
    source: { title: '学科网 · 2007年天津卷理科数学原卷', url: 'https://m.zxxk.com/soft/35883135.html' }
  },
  {
    id: '2008-national1-li-11', year: 2008, paper: '全国卷Ⅰ · 理科', number: '11', chapter: 'angle', subtype: '斜三棱柱与线面角',
    statement: ['已知三棱柱 \\(ABC-A_1B_1C_1\\) 的侧棱与底面边长都相等，\\(A_1\\) 在底面 \\(ABC\\) 内的射影为 \\(\\triangle ABC\\) 的中心，则 \\(AB_1\\) 与底面 \\(ABC\\) 所成角的正弦值等于（　　）'],
    options: ['\\(\\dfrac13\\)', '\\(\\dfrac{\\sqrt2}{3}\\)', '\\(\\dfrac{\\sqrt3}{3}\\)', '\\(\\dfrac23\\)'],
    figure: {
      title: '满足射影条件的斜三棱柱',
      points: { A: [0, 0, 0], B: [1, 0, 0], C: [.5, Math.sqrt(3) / 2, 0], 'A₁': [.5, Math.sqrt(3) / 6, Math.sqrt(6) / 3], 'B₁': [1.5, Math.sqrt(3) / 6, Math.sqrt(6) / 3], 'C₁': [1, Math.sqrt(3) / 2, Math.sqrt(6) / 3], O: [.5, Math.sqrt(3) / 6, 0] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'], aux: [['A₁', 'O'], ['A', 'B₁']], faces: [['A', 'B', 'B₁', 'A₁']]
    },
    figureCaption: '取公共棱长为 1；\\(A_1O\\perp\\) 底面，O 为等边三角形 ABC 的中心，辅助线为 \\(AB_1\\)。',
    solution: [
      '设公共棱长为 \\(a\\)，底面中心为 \\(O\\)。由射影条件，\\(A_1A=A_1B=A_1C=a\\)，故三棱锥 \\(A_1-ABC\\) 为正四面体。',
      '底面等边三角形中 \\(AO=\\frac{\\sqrt3}{3}a\\)，所以 \\(A_1O=\\sqrt{a^2-AO^2}=\\frac{\\sqrt6}{3}a\\)。点 \\(B_1\\) 到底面的距离也为 \\(A_1O\\)。',
      '因为 \\(\\angle BAA_1=60^\\circ\\)，由向量或余弦定理得 \\(AB_1=\\sqrt3a\\)。',
      '设线面角为 \\(\\theta\\)，则 \\(\\sin\\theta=\\frac{A_1O}{AB_1}=\\frac{\\sqrt2}{3}\\)。'
    ],
    answer: '选 B，\\(\\dfrac{\\sqrt2}{3}\\)。',
    source: { title: '人人文库 · 2008年全国Ⅰ卷理科原卷及答案', url: 'https://www.renrendoc.com/paper/170778811.html' }
  },
  {
    id: '2009-shandong-li-18', year: 2009, paper: '山东卷 · 理科', number: '18', chapter: 'parallel', subtype: '线面平行与二面角',
    statement: [
      '如图，在直四棱柱 \\(ABCD-A_1B_1C_1D_1\\) 中，底面 \\(ABCD\\) 为等腰梯形，\\(AB\\parallel CD\\)，\\(AB=4,BC=CD=2,AA_1=2\\)，\\(E,E_1,F\\) 分别是棱 \\(AD,AA_1,AB\\) 的中点。',
      '（1）证明：直线 \\(EE_1\\parallel\\) 平面 \\(FCC_1\\)；',
      '（2）求二面角 \\(B-FC_1-C\\) 的余弦值。'
    ],
    figure: {
      title: '直四棱柱及中点辅助线',
      points: { A: [-2, 0, 0], B: [2, 0, 0], C: [1, Math.sqrt(3), 0], D: [-1, Math.sqrt(3), 0], 'A₁': [-2, 0, 2], 'B₁': [2, 0, 2], 'C₁': [1, Math.sqrt(3), 2], 'D₁': [-1, Math.sqrt(3), 2], E: [-1.5, Math.sqrt(3) / 2, 0], 'E₁': [-2, 0, 1], F: [0, 0, 0], 'F₁': [0, 0, 2] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'D₁'], ['D₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁'], ['D', 'D₁']],
      hidden: ['CD', 'DA', 'DD₁'], aux: [['E', 'E₁'], ['F₁', 'C'], ['F', 'C₁']], faces: [['A', 'B', 'B₁', 'A₁']]
    },
    figureCaption: '底面为等腰梯形，侧棱垂直底面；补出 \\(A_1B_1\\) 的中点 \\(F_1\\)，显示证明所用辅助线。',
    solution: [
      '取 \\(F_1\\) 为 \\(A_1B_1\\) 的中点。由三角形中位线定理，\\(EE_1\\parallel A_1D\\)。又 \\(A_1F_1\\parallel DC\\) 且 \\(A_1F_1=DC\\)，故 \\(A_1F_1CD\\) 为平行四边形，从而 \\(A_1D\\parallel F_1C\\)。',
      '因为 \\(F_1C\\subset\\) 平面 \\(FCC_1\\)，且 \\(EE_1\\not\\subset\\) 平面 \\(FCC_1\\)，所以 \\(EE_1\\parallel\\) 平面 \\(FCC_1\\)。',
      '底面内可得 \\(BF=BC=CF=2\\)。取 \\(O\\) 为 \\(CF\\) 中点，则 \\(BO=\\sqrt3\\)，且 \\(BO\\perp\\) 平面 \\(CFC_1\\)。在平面 \\(CFC_1\\) 内作 \\(OP\\perp FC_1\\)，连接 \\(BP\\)，则 \\(\\angle BPO\\) 为所求二面角的平面角。',
      '由 \\(OF=1,CC_1=2,FC_1=2\\sqrt2\\)，得 \\(OP=\\frac{OF\\cdot CC_1}{FC_1}=\\frac{\\sqrt2}{2}\\)，从而 \\(BP=\\sqrt{BO^2+OP^2}=\\sqrt{\\frac72}\\)。',
      '所以 \\(\\cos\\angle BPO=\\frac{OP}{BP}=\\frac{\\sqrt7}{7}\\)。'
    ],
    answer: '（1）见证明；（2）\\(\\dfrac{\\sqrt7}{7}\\)。',
    source: { title: '百度文库 · 2009年山东理科数学解析', url: 'https://wk.baidu.com/view/35ef9d5f312b3169a451a43f' }
  },
  {
    id: '2010-shaanxi-li-7', year: 2010, paper: '陕西卷 · 理科', number: '7', chapter: 'structure', subtype: '三视图还原与体积',
    statement: ['若某空间几何体的三视图如图所示，则该几何体的体积是（　　）'],
    options: ['\\(\\dfrac13\\)', '\\(\\dfrac23\\)', '\\(1\\)', '\\(2\\)'],
    figure: {
      preset: 'threeViews', title: '横放直三棱柱的三视图重绘', scale: 70,
      origins: { front: [90, 155], side: [350, 155], top: [90, 320] },
      views: [
        { key: 'front', title: '正视图', points: [[0, 0], [Math.SQRT2, 0], [Math.SQRT2, 1], [0, 1]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]], closed: true, labelX: Math.SQRT2 / 2, labelY: -1.55, labels: [{ text: '√2', at: [Math.SQRT2 / 2, -.16] }, { text: '1', at: [-.17, .5] }] },
        { key: 'side', title: '侧视图', points: [[0, 0], [Math.SQRT2, 0], [0, 1]], edges: [[0, 1], [1, 2], [2, 0]], closed: true, labelX: Math.SQRT2 / 2, labelY: -1.55, labels: [{ text: '√2', at: [Math.SQRT2 / 2, -.16] }, { text: '1', at: [-.17, .5] }] },
        { key: 'top', title: '俯视图', points: [[0, 0], [Math.SQRT2, 0], [Math.SQRT2, Math.SQRT2], [0, Math.SQRT2]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]], closed: true, labelX: Math.SQRT2 / 2, labelY: .55, labels: [{ text: '√2', at: [Math.SQRT2 / 2, -.16] }] }
      ]
    },
    figureCaption: '依原图尺寸重绘：正视图与俯视图为矩形，侧视图为直角三角形；三图共用同一绘图比例。',
    solution: [
      '由三视图还原为一个横放的直三棱柱：三角形截面的两条直角边分别为 \\(1,\\sqrt2\\)，棱柱长度为 \\(\\sqrt2\\)。',
      '棱柱体积等于三角形截面积乘长度，即 \\(V=\\frac12\\times1\\times\\sqrt2\\times\\sqrt2=1\\)。'
    ],
    answer: '选 C，体积为 \\(1\\)。',
    source: { title: '人人文库 · 2010年陕西理科数学解析卷', url: 'https://www.renrendoc.com/paper/378922215.html' }
  },
  {
    id: '2011-newnational-li-15', year: 2011, paper: '新课标全国卷 · 理科', number: '15', chapter: 'measure', subtype: '球截面与棱锥体积',
    statement: ['已知矩形 \\(ABCD\\) 的顶点都在半径为 \\(4\\) 的球 \\(O\\) 的球面上，且 \\(AB=6,BC=2\\sqrt3\\)，则棱锥 \\(O-ABCD\\) 的体积为________。'],
    figure: {
      title: '球心与矩形构成的四棱锥',
      points: { A: [-3, -Math.sqrt(3), 0], B: [3, -Math.sqrt(3), 0], C: [3, Math.sqrt(3), 0], D: [-3, Math.sqrt(3), 0], O: [0, 0, 2], M: [0, 0, 0] },
      edges: [['O', 'A'], ['O', 'B'], ['O', 'C'], ['O', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['OD', 'CD', 'DA'], aux: [['O', 'M']], faces: [['O', 'A', 'B'], ['O', 'B', 'C']]
    },
    figureCaption: '矩形中心为 M；\\(OA=OB=OC=OD=4\\)，\\(OM=2\\) 且垂直于矩形所在平面。',
    solution: [
      '设矩形中心为 \\(M\\)。矩形外接圆半径 \\(r=\\frac12\\sqrt{AB^2+BC^2}=2\\sqrt3\\)。',
      '球心与截面圆心的连线垂直于截面，故棱锥高 \\(OM=\\sqrt{4^2-r^2}=2\\)。',
      '矩形面积 \\(S_{ABCD}=6\\times2\\sqrt3=12\\sqrt3\\)，所以 \\(V=\\frac13\\times12\\sqrt3\\times2=8\\sqrt3\\)。'
    ],
    answer: '\\(8\\sqrt3\\)。',
    source: { title: '人人文库 · 2011年新课标全国卷理科原卷及答案', url: 'https://www.renrendoc.com/paper/261956464.html' }
  },
  {
    id: '2012-liaoning-li-16', year: 2012, paper: '辽宁卷 · 理科', number: '16', chapter: 'distance', subtype: '补形与点面距离',
    statement: ['已知正三棱锥 \\(P-ABC\\)，点 \\(P,A,B,C\\) 都在半径为 \\(\\sqrt3\\) 的球面上，若 \\(PA,PB,PC\\) 两两相互垂直，则球心到截面 \\(ABC\\) 的距离为________。'],
    figure: {
      title: '三条侧棱两两垂直的正三棱锥',
      points: { P: [0, 0, 0], A: [2, 0, 0], B: [0, 2, 0], C: [0, 0, 2], O: [1, 1, 1], H: [2 / 3, 2 / 3, 2 / 3] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['A', 'B'], ['B', 'C'], ['C', 'A']],
      hidden: ['PB'], aux: [['O', 'H']], faces: [['A', 'B', 'C'], ['P', 'A', 'C']],
      labelOffsets: { O: [17, -10], H: [-17, 15] }
    },
    figureCaption: '以三条两两垂直的侧棱为坐标轴；O 为补形正方体的中心，H 是 O 在平面 ABC 上的垂足。',
    solution: [
      '正三棱锥中 \\(PA=PB=PC\\)，又三条侧棱两两垂直，故可补成棱长为 \\(a\\) 的正方体。其体对角线为外接球直径，\\(\\sqrt3a=2\\sqrt3\\)，所以 \\(a=2\\)。',
      '以 \\(P\\) 为原点、三条侧棱为坐标轴，则 \\(A(2,0,0),B(0,2,0),C(0,0,2)\\)，球心 \\(O(1,1,1)\\)。',
      '平面 \\(ABC\\) 的方程为 \\(x+y+z=2\\)，故所求距离 \\(d=\\frac{|1+1+1-2|}{\\sqrt3}=\\frac{\\sqrt3}{3}\\)。'
    ],
    answer: '\\(\\dfrac{\\sqrt3}{3}\\)。',
    source: { title: '人人文库 · 2012年辽宁理科第16题解析', url: 'https://www.renrendoc.com/paper/299507427.html' }
  },
  {
    id: '2013-newnational1-li-18', year: 2013, paper: '新课标Ⅰ卷 · 理科', number: '18', chapter: 'perpendicular', subtype: '垂直证明与线面角',
    statement: [
      '如图，三棱柱 \\(ABC-A_1B_1C_1\\) 中，\\(CA=CB,AB=AA_1,\\angle BAA_1=60^\\circ\\)。',
      '（Ⅰ）证明：\\(AB\\perp A_1C\\)；',
      '（Ⅱ）若平面 \\(ABC\\perp\\) 平面 \\(AA_1B_1B\\)，\\(AB=CB=2\\)，求直线 \\(A_1C\\) 与平面 \\(BB_1C_1C\\) 所成角的正弦值。'
    ],
    figure: {
      title: '三棱柱垂直证明与坐标模型',
      points: { A: [-1, 0, 0], B: [1, 0, 0], C: [0, Math.sqrt(3), 0], 'A₁': [0, 0, Math.sqrt(3)], 'B₁': [2, 0, Math.sqrt(3)], 'C₁': [1, Math.sqrt(3), Math.sqrt(3)], O: [0, 0, 0] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'], aux: [['C', 'O'], ['A₁', 'O'], ['A₁', 'C']], faces: [['A', 'B', 'B₁', 'A₁']]
    },
    figureCaption: '按第（Ⅱ）问条件建立坐标；O 为 AB 中点，辅助线 CO、\\(A_1O\\) 用于证明第（Ⅰ）问。',
    solution: [
      '取 \\(O\\) 为 \\(AB\\) 中点，连接 \\(CO,A_1O\\)。由 \\(CA=CB\\)，得 \\(CO\\perp AB\\)。又 \\(AB=AA_1\\) 且 \\(\\angle BAA_1=60^\\circ\\)，故 \\(\\triangle ABA_1\\) 为等边三角形，从而 \\(A_1O\\perp AB\\)。',
      '因为 \\(CO\\) 与 \\(A_1O\\) 是平面 \\(COA_1\\) 内两条相交直线，所以 \\(AB\\perp\\) 平面 \\(COA_1\\)，进而 \\(AB\\perp A_1C\\)。',
      '第（Ⅱ）问中取 \\(A(-1,0,0),B(1,0,0),C(0,\\sqrt3,0),A_1(0,0,\\sqrt3)\\)。平面 \\(BB_1C_1C\\) 的一个法向量为 \\(\\vec n=(\\sqrt3,1,-1)\\)，而 \\(\\overrightarrow{A_1C}=(0,\\sqrt3,-\\sqrt3)\\)。',
      '设线面角为 \\(\\theta\\)，则 \\(\\sin\\theta=\\frac{|\\overrightarrow{A_1C}\\cdot\\vec n|}{|\\overrightarrow{A_1C}||\\vec n|}=\\frac{2\\sqrt3}{\\sqrt6\\sqrt5}=\\frac{\\sqrt{10}}5\\)。'
    ],
    answer: '（Ⅰ）见证明；（Ⅱ）\\(\\dfrac{\\sqrt{10}}5\\)。',
    source: { title: '高考立体几何题统计 · 含2013年原题', url: 'https://m.fx361.com/news/2017/1206/2825800.html' }
  },
  {
    id: '2014-newnational1-li-12', year: 2014, paper: '新课标全国Ⅰ卷 · 理科', number: '12', chapter: 'structure', subtype: '三视图与最长棱',
    statement: ['如图，网格纸上小正方形的边长为 \\(1\\)，粗实线画出的是某多面体的三视图，则该多面体的各条棱中，最长的棱的长度为（　　）'],
    options: ['\\(6\\sqrt2\\)', '\\(6\\)', '\\(4\\sqrt2\\)', '\\(4\\)'],
    figure: {
      preset: 'threeViews', title: '三棱锥三视图的网格重绘', scale: 30,
      origins: { front: [85, 160], side: [340, 160], top: [85, 330] },
      views: [
        { key: 'front', title: '正视图', points: [[0, 4], [4, 4], [4, 0], [4, 2]], edges: [[0, 1], [1, 2], [2, 0], [0, 3]], closed: true, grid: [4, 4], labelX: 2, labelY: -4.65 },
        { key: 'side', title: '侧视图', points: [[0, 0], [0, 4], [4, 2]], edges: [[0, 1], [1, 2], [2, 0]], closed: true, grid: [4, 4], labelX: 2, labelY: -4.65 },
        { key: 'top', title: '俯视图', points: [[0, 4], [4, 4], [4, 0]], edges: [[0, 1], [1, 2], [2, 0]], closed: true, grid: [4, 4], labelX: 2, labelY: .7 }
      ]
    },
    figureCaption: '逐项对照原卷扫描图重绘，每格边长为 1；正视图保留内部棱的投影，侧视图保持原图朝向。',
    solution: [
      '由三视图可还原为一个四面体。按三个视图共同确定四个顶点，可取 \\(A(0,0,4),B(4,0,4),C(4,4,2),D(4,0,0)\\)。',
      '逐棱计算：\\(AB=BD=4,BC=CD=2\\sqrt5,AD=4\\sqrt2\\)，而 \\(AC=\\sqrt{4^2+4^2+2^2}=6\\)。',
      '比较 \\(6,4,4\\sqrt2,2\\sqrt5\\)，最长棱为 \\(AC=6\\)。'
    ],
    answer: '选 B，最长棱长为 \\(6\\)。',
    source: { title: '中国教育在线 · 2014年全国Ⅰ卷原卷第3页', url: 'https://gaokao.eol.cn/shiti/zhenti/201406/t20140607_1127949_2.shtml' }
  },
  {
    id: '2015-newnational2-li-9', year: 2015, paper: '新课标全国Ⅱ卷 · 理科', number: '9', chapter: 'sphere', subtype: '球与体积最值',
    statement: ['已知 \\(A,B\\) 是球 \\(O\\) 的球面上两点，\\(\\angle AOB=90^\\circ\\)，\\(C\\) 为该球面上的动点，若三棱锥 \\(O-ABC\\) 体积的最大值为 \\(36\\)，则球 \\(O\\) 的表面积为（　　）'],
    options: ['\\(36\\pi\\)', '\\(64\\pi\\)', '\\(144\\pi\\)', '\\(256\\pi\\)'],
    figure: { preset: 'sphereTrihedron', title: '三棱锥体积最大时的球半径模型' },
    figureCaption: '图中展示体积最大的特殊位置：\\(OC\\perp\\) 平面 AOB，且 \\(OA,OB,OC\\) 两两垂直。',
    solution: [
      '设球半径为 \\(R\\)。以 \\(\\triangle AOB\\) 为底面，由 \\(OA=OB=R\\) 且夹角为 \\(90^\\circ\\)，得 \\(S_{\\triangle AOB}=\\frac12R^2\\)。',
      '点 \\(C\\) 到平面 \\(AOB\\) 的距离不超过 \\(R\\)，当 \\(OC\\perp\\) 平面 \\(AOB\\) 时取等号。因此 \\(V_{O-ABC}\\leq\\frac13\\cdot\\frac12R^2\\cdot R=\\frac{R^3}{6}\\)。',
      '由最大值为 \\(36\\)，得 \\(R^3=216\\)，即 \\(R=6\\)。故球的表面积为 \\(4\\pi R^2=144\\pi\\)。'
    ],
    answer: '选 C，\\(144\\pi\\)。',
    source: { title: '21世纪教育网 · 全国卷立体几何真题汇编', url: 'https://zy.21cnjy.com/6095431' }
  },
  {
    id: '2016-newnational1-li-18', year: 2016, paper: '新课标全国Ⅰ卷 · 理科', number: '18', chapter: 'perpendicular', subtype: '面面垂直与二面角',
    statement: [
      '如图，在以 \\(A,B,C,D,E,F\\) 为顶点的五面体中，面 \\(ABEF\\) 为正方形，\\(AF=2FD\\)，\\(\\angle AFD=90^\\circ\\)，且二面角 \\(D-AF-E\\) 与二面角 \\(C-BE-F\\) 都是 \\(60^\\circ\\)。',
      '（Ⅰ）证明：平面 \\(ABEF\\perp\\) 平面 \\(EFDC\\)；',
      '（Ⅱ）求二面角 \\(E-BC-A\\) 的余弦值。'
    ],
    figure: {
      title: '五面体ABEFCD的坐标重绘',
      points: { E: [0, 0, 0], F: [2, 0, 0], A: [2, 2, 0], B: [0, 2, 0], D: [1.5, 0, Math.sqrt(3) / 2], C: [.5, 0, Math.sqrt(3) / 2] },
      edges: [['A', 'B'], ['B', 'E'], ['E', 'F'], ['F', 'A'], ['F', 'D'], ['D', 'C'], ['C', 'E'], ['B', 'C'], ['A', 'D']],
      hidden: ['EF', 'FD', 'CE'], faces: [['A', 'B', 'E', 'F'], ['A', 'D', 'F']]
    },
    figureCaption: '取 FD=1 按题设坐标重绘；五个面为 ABEF、EFDC、ABCD、ADF、BCE，保留负余弦所对应的钝二面角方向。',
    solution: [
      '因为 \\(ABEF\\) 是正方形，所以 \\(AF\\perp FE\\)；又 \\(\\angle AFD=90^\\circ\\)，故 \\(AF\\perp DF\\)。由于 \\(DF,FE\\) 是平面 \\(EFDC\\) 内两条相交直线，所以 \\(AF\\perp\\) 平面 \\(EFDC\\)。',
      '又 \\(AF\\subset\\) 平面 \\(ABEF\\)，故平面 \\(ABEF\\perp\\) 平面 \\(EFDC\\)。',
      '设 \\(FD=a\\)，取 \\(E(0,0,0),F(2a,0,0),A(2a,2a,0),B(0,2a,0),D(\\frac{3a}{2},0,\\frac{\\sqrt3a}{2}),C(\\frac a2,0,\\frac{\\sqrt3a}{2})\\)。',
      '平面 \\(BEC\\) 的法向量可取 \\(\\vec m=(\\sqrt3,0,-1)\\)，平面 \\(ABC\\) 的法向量可取 \\(\\vec n=(0,\\sqrt3,4)\\)。结合二面角方向，\\(\\cos\\theta=\\frac{\\vec m\\cdot\\vec n}{|\\vec m||\\vec n|}=-\\frac{2\\sqrt{19}}{19}\\)。'
    ],
    answer: '（Ⅰ）见证明；（Ⅱ）\\(-\\dfrac{2\\sqrt{19}}{19}\\)。',
    source: { title: '中国教育在线 · 2016年全国Ⅰ卷理科数学', url: 'https://gaokao.eol.cn/shiti/zhenti/201606/t20160607_1409185.shtml' }
  },
  {
    id: '2017-newnational2-wen-18', year: 2017, paper: '新课标全国Ⅱ卷 · 文科', number: '18', chapter: 'measure', subtype: '线面平行与棱锥体积',
    statement: [
      '如图，四棱锥 \\(P-ABCD\\) 中，侧面 \\(PAD\\) 为等边三角形且垂直于底面 \\(ABCD\\)，\\(AB=BC=\\frac12AD\\)，\\(\\angle BAD=\\angle ABC=90^\\circ\\)。',
      '（1）证明：直线 \\(BC\\parallel\\) 平面 \\(PAD\\)；',
      '（2）若 \\(\\triangle PCD\\) 的面积为 \\(2\\sqrt7\\)，求四棱锥 \\(P-ABCD\\) 的体积。'
    ],
    figure: {
      title: '侧面垂直底面的四棱锥',
      points: { A: [0, 0, 0], B: [2, 0, 0], C: [2, 2, 0], D: [0, 4, 0], P: [0, 2, 2 * Math.sqrt(3)], M: [0, 2, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['P', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['PD', 'CD', 'DA'], aux: [['P', 'M']], faces: [['P', 'A', 'B'], ['P', 'B', 'C']]
    },
    figureCaption: '按第（2）问求得的比例绘制；M 为 AD 中点，PM 是等边三角形 PAD 的高，也是四棱锥的高。',
    solution: [
      '由 \\(\\angle BAD=\\angle ABC=90^\\circ\\)，得 \\(BC\\parallel AD\\)。又 \\(AD\\subset\\) 平面 \\(PAD\\)，而 \\(BC\\not\\subset\\) 平面 \\(PAD\\)，所以 \\(BC\\parallel\\) 平面 \\(PAD\\)。',
      '设 \\(AB=BC=x\\)，则 \\(AD=2x\\)。取 \\(AD\\) 中点 \\(M\\)。侧面 \\(PAD\\) 为等边三角形，故 \\(PM=\\sqrt3x\\) 且 \\(PM\\perp AD\\)。由侧面与底面垂直，得 \\(PM\\perp\\) 底面。',
      '底面直角梯形面积 \\(S_{ABCD}=\\frac{AD+BC}{2}\\cdot AB=\\frac32x^2\\)。',
      '在 \\(\\triangle PCD\\) 中，\\(PC=PD=2x,CD=\\sqrt2x\\)，故其面积为 \\(\\frac{\\sqrt7}{2}x^2=2\\sqrt7\\)，解得 \\(x=2\\)。',
      '所以 \\(V=\\frac13\\cdot\\frac32x^2\\cdot\\sqrt3x=\\frac{\\sqrt3}{2}x^3=4\\sqrt3\\)。'
    ],
    answer: '（1）见证明；（2）\\(4\\sqrt3\\)。',
    source: { title: '21世纪教育网 · 2017年全国Ⅱ卷文科第18题', url: 'https://zy.21cnjy.com/4416250' }
  },
  {
    id: '2018-newnational1-li-12', year: 2018, paper: '新课标全国Ⅰ卷 · 理科', number: '12', chapter: 'section', subtype: '正方体截面面积最值',
    statement: ['已知正方体的棱长为 \\(1\\)，每条棱所在直线与平面 \\(\\alpha\\) 所成的角都相等，则 \\(\\alpha\\) 截此正方体所得截面面积的最大值为（　　）'],
    options: ['\\(\\dfrac{3\\sqrt3}{4}\\)', '\\(\\dfrac{2\\sqrt3}{3}\\)', '\\(\\dfrac{3\\sqrt2}{4}\\)', '\\(\\dfrac{\\sqrt3}{2}\\)'],
    figure: { preset: 'sectionCube', params: { t: 1.5 }, title: '正方体面积最大的正六边形截面' },
    figureCaption: '最大截面对应 \\(x+y+z=\\frac32\\)，经过六条棱的中点，是正六边形。可在本章截面实验中拖动验证。',
    solution: [
      '把正方体置于 \\([0,1]^3\\)。设平面法向量为 \\(\\vec n=(n_1,n_2,n_3)\\)。三组棱与平面所成角相等，要求 \\(|n_1|=|n_2|=|n_3|\\)，故可取截面平面族为 \\(x+y+z=t\\)。',
      '由对称性只需讨论 \\(0<t\\leq\\frac32\\)。当 \\(0<t\\leq1\\) 时，截面为三角形，面积 \\(S(t)=\\frac{\\sqrt3}{2}t^2\\)。',
      '当 \\(1\\leq t\\leq\\frac32\\) 时，截面为六边形，面积 \\(S(t)=\\frac{\\sqrt3}{2}[t^2-3(t-1)^2]=\\frac{\\sqrt3}{2}(-2t^2+6t-3)\\)。',
      '第二段在 \\(t=\\frac32\\) 时取得最大值，且大于第一段端点值，所以 \\(S_{\\max}=S(\\frac32)=\\frac{3\\sqrt3}{4}\\)。此时截面为边长 \\(\\frac{\\sqrt2}{2}\\) 的正六边形。'
    ],
    answer: '选 A，\\(\\dfrac{3\\sqrt3}{4}\\)。',
    source: { title: '中国教育在线 · 2018年全国Ⅰ卷理科原卷', url: 'https://gaokao.eol.cn/shiti/zhenti/201806/t20180608_1607098_1.shtml' }
  },
  {
    id: '2019-newnational1-li-12', year: 2019, paper: '新课标全国Ⅰ卷 · 理科', number: '12', chapter: 'sphere', subtype: '三棱锥外接球与补形',
    statement: ['已知三棱锥 \\(P-ABC\\) 的四个顶点在球 \\(O\\) 的球面上，\\(PA=PB=PC\\)，\\(\\triangle ABC\\) 是边长为 \\(2\\) 的正三角形，\\(E,F\\) 分别是 \\(PA,AB\\) 的中点，\\(\\angle CEF=90^\\circ\\)，则球 \\(O\\) 的体积为（　　）'],
    options: ['\\(8\\sqrt6\\pi\\)', '\\(4\\sqrt6\\pi\\)', '\\(2\\sqrt6\\pi\\)', '\\(\\sqrt6\\pi\\)'],
    figure: {
      title: '可补成正方体的三棱锥',
      points: { P: [0, 0, 0], A: [Math.SQRT2, 0, 0], B: [0, Math.SQRT2, 0], C: [0, 0, Math.SQRT2], E: [Math.SQRT2 / 2, 0, 0], F: [Math.SQRT2 / 2, Math.SQRT2 / 2, 0] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['A', 'B'], ['B', 'C'], ['C', 'A']],
      hidden: ['PB'], aux: [['E', 'F'], ['C', 'E']], faces: [['P', 'A', 'C'], ['A', 'B', 'C']]
    },
    figureCaption: '按解析所得三条侧棱两两垂直且长为 \\(\\sqrt2\\) 绘制；E、F 分别为 PA、AB 中点。',
    solution: [
      '因为 \\(E,F\\) 分别是 \\(PA,AB\\) 的中点，所以 \\(EF\\parallel PB\\)。又 \\(\\angle CEF=90^\\circ\\)，故 \\(PB\\perp CE\\)。',
      '取 \\(AC\\) 中点 \\(D\\)。由 \\(PA=PB=PC\\) 且底面为正三角形，可得 \\(AC\\perp\\) 平面 \\(BDP\\)，从而 \\(PB\\perp AC\\)。因为 \\(AC,CE\\) 是平面 \\(PAC\\) 内两条相交直线，所以 \\(PB\\perp\\) 平面 \\(PAC\\)。',
      '于是 \\(PB\\perp PA,PB\\perp PC\\)。结合 \\(PA=PB=PC\\) 及底面边长为2，得三条侧棱两两垂直且 \\(PA=PB=PC=\\sqrt2\\)。',
      '将三棱锥补成棱长为 \\(\\sqrt2\\) 的正方体，则 \\(2R=\\sqrt{2+2+2}=\\sqrt6\\)，即 \\(R=\\frac{\\sqrt6}{2}\\)。',
      '球的体积 \\(V=\\frac43\\pi R^3=\\frac43\\pi(\\frac{\\sqrt6}{2})^3=\\sqrt6\\pi\\)。'
    ],
    answer: '选 D，\\(\\sqrt6\\pi\\)。',
    source: { title: '人民网 · 2019年全国Ⅰ卷理科数学试题答案', url: 'https://edu.people.com.cn/n1/2019/0609/c1053-31126221.html' }
  },
  {
    id: '2020-national1-li-10', year: 2020, paper: '全国Ⅰ卷 · 理科', number: '10', chapter: 'sphere', subtype: '球截面与表面积',
    statement: ['已知 \\(A,B,C\\) 为球 \\(O\\) 的球面上的三个点，\\(\\odot O_1\\) 为 \\(\\triangle ABC\\) 的外接圆，若 \\(\\odot O_1\\) 的面积为 \\(4\\pi\\)，\\(AB=BC=AC=OO_1\\)，则球 \\(O\\) 的表面积为（　　）'],
    options: ['\\(64\\pi\\)', '\\(48\\pi\\)', '\\(36\\pi\\)', '\\(32\\pi\\)'],
    figure: { preset: 'sphereSection', title: '球O与三角形ABC的外接圆O1' },
    figureCaption: '按解析所得 \\(R=4,r=2,OO_1=2\\sqrt3\\) 绘制；A、B、C 构成截面内的等边三角形。',
    solution: [
      '设截面圆半径为 \\(r\\)，球半径为 \\(R\\)。由 \\(\\pi r^2=4\\pi\\)，得 \\(r=2\\)。',
      '\\(\\triangle ABC\\) 为等边三角形，设边长为 \\(a\\)，则 \\(r=\\frac{a}{\\sqrt3}=2\\)，故 \\(a=2\\sqrt3\\)，从而 \\(OO_1=2\\sqrt3\\)。',
      '球心与截面圆心的连线垂直于截面，故 \\(R^2=OO_1^2+r^2=(2\\sqrt3)^2+2^2=16\\)。',
      '所以球的表面积 \\(S=4\\pi R^2=64\\pi\\)。'
    ],
    answer: '选 A，\\(64\\pi\\)。',
    source: { title: '中国教育在线 · 2020年全国Ⅰ卷理科原卷', url: 'https://gaokao.eol.cn/shiti/zhenti/202007/t20200709_1737395.shtml' }
  },
  {
    id: '2021-newgaokao1-12', year: 2021, paper: '新高考全国Ⅰ卷', number: '12', chapter: 'section', subtype: '双参数动点与位置关系',
    statement: ['在正三棱柱 \\(ABC-A_1B_1C_1\\) 中，\\(AB=AA_1=1\\)，点 \\(P\\) 满足 \\(\\overrightarrow{BP}=\\lambda\\overrightarrow{BC}+\\mu\\overrightarrow{BB_1}\\)，其中 \\(\\lambda\\in[0,1],\\mu\\in[0,1]\\)，则（　　）'],
    options: [
      '当 \\(\\lambda=1\\) 时，\\(\\triangle AB_1P\\) 的周长为定值',
      '当 \\(\\mu=1\\) 时，三棱锥 \\(P-A_1BC\\) 的体积为定值',
      '当 \\(\\lambda=\\dfrac12\\) 时，有且仅有一个点 \\(P\\)，使得 \\(A_1P\\perp BP\\)',
      '当 \\(\\mu=\\dfrac12\\) 时，有且仅有一个点 \\(P\\)，使得 \\(A_1B\\perp\\) 平面 \\(AB_1P\\)'
    ],
    figure: {
      title: '正三棱柱侧面内的双参数动点',
      points: { B: [0, 0, 0], C: [1, 0, 0], A: [.5, Math.sqrt(3) / 2, 0], 'B₁': [0, 0, 1], 'C₁': [1, 0, 1], 'A₁': [.5, Math.sqrt(3) / 2, 1], P: [.5, 0, .5] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁']],
      hidden: ['AC', 'CC₁'], aux: [['B', 'P'], ['A₁', 'P']], faces: [['B', 'C', 'C₁', 'B₁']]
    },
    figureCaption: 'P 在矩形侧面 \\(BCC_1B_1\\) 内运动；图中取 \\(\\lambda=\\mu=\\frac12\\) 作位置示意，不代表四个选项的特定状态。',
    solution: [
      '取 \\(B(0,0,0),C(1,0,0),B_1(0,0,1),A(\\frac12,\\frac{\\sqrt3}{2},0),A_1(\\frac12,\\frac{\\sqrt3}{2},1)\\)，则 \\(P(\\lambda,0,\\mu)\\)，即 P 在侧面 \\(BCC_1B_1\\) 内及边界上运动。',
      'A 错误：当 \\(\\lambda=1\\) 时，周长为 \\(\\sqrt2+\\sqrt{1+\\mu^2}+\\sqrt{1+(1-\\mu)^2}\\)，并非常数。',
      'B 正确：当 \\(\\mu=1\\) 时，P 在 \\(B_1C_1\\) 上。因 \\(B_1C_1\\parallel BC\\)，故 \\(B_1C_1\\parallel\\) 平面 \\(A_1BC\\)，P 到固定平面的距离不变，三棱锥体积为定值。',
      'C 错误：当 \\(\\lambda=\\frac12\\) 时，垂直条件化为 \\(\\overrightarrow{A_1P}\\cdot\\overrightarrow{BP}=\\mu(\\mu-1)=0\\)，故 \\(\\mu=0\\) 或 \\(1\\)，共有两个点。',
      'D 正确：当 \\(\\mu=\\frac12\\) 时，\\(\\overrightarrow{A_1B}\\cdot\\overrightarrow{AB_1}=0\\)，且 \\(\\overrightarrow{A_1B}\\cdot\\overrightarrow{AP}=\\frac{1-\\lambda}{2}\\)。只有 \\(\\lambda=1\\) 时，\\(A_1B\\) 垂直于平面 \\(AB_1P\\) 内两条相交直线，故 P 唯一。'
    ],
    answer: '选 BD。',
    source: { title: '中国教育在线 · 2021年新高考Ⅰ卷原卷第2页', url: 'https://gaokao.eol.cn/shiti/sx/202106/t20210608_2119832_1.shtml' }
  },
  {
    id: '2022-newgaokao2-7', year: 2022, paper: '新高考全国Ⅱ卷', number: '7', chapter: 'sphere', subtype: '正三棱台外接球',
    statement: ['已知正三棱台的高为 \\(1\\)，上下底面的边长分别为 \\(3\\sqrt3\\) 和 \\(4\\sqrt3\\)，其顶点都在同一球面上，则该球的表面积为（　　）'],
    options: ['\\(100\\pi\\)', '\\(128\\pi\\)', '\\(144\\pi\\)', '\\(192\\pi\\)'],
    figure: { preset: 'triangularFrustum', title: '上下底边长为3√3和4√3、高为1的正三棱台', view: { azimuth: 35, elevation: 24 } },
    figureCaption: '下底面外接圆半径为4，上底面为3，两底面相距1；图形按该真实比例生成，球心位置需另行计算。',
    solution: [
      '正三角形外接圆半径等于边长除以 \\(\\sqrt3\\)，所以上、下底面的外接圆半径分别为 \\(r_1=3,r_2=4\\)。',
      '把下底面中心置于 \\(z=0\\)，上底面中心置于 \\(z=1\\)。球心在两底面中心连线上，设其坐标为 \\(z=t\\)，球半径为 \\(R\\)。',
      '由六个顶点到球心等距，\\(R^2=t^2+4^2=(t-1)^2+3^2\\)，解得 \\(t=-3,R^2=25\\)。球心位于棱台外部、下底面的另一侧。',
      '所以球的表面积 \\(S=4\\pi R^2=100\\pi\\)。'
    ],
    answer: '选 A，\\(100\\pi\\)。',
    source: { title: '中国教育在线 · 2022年新高考Ⅱ卷原卷第2页', url: 'https://gaokao.eol.cn/shiti/zhenti/202206/t20220608_2230674_1.shtml' }
  },
  {
    id: '2023-newstandard1-18', year: 2023, paper: '新课标Ⅰ卷', number: '18', chapter: 'angle', subtype: '向量证明平行与二面角',
    statement: [
      '如图，在正四棱柱 \\(ABCD-A_1B_1C_1D_1\\) 中，\\(AB=2,AA_1=4\\)。点 \\(A_2,B_2,C_2,D_2\\) 分别在棱 \\(AA_1,BB_1,CC_1,DD_1\\) 上，\\(AA_2=1,BB_2=DD_2=2,CC_2=3\\)。',
      '（1）证明：\\(B_2C_2\\parallel A_2D_2\\)；',
      '（2）点 \\(P\\) 在棱 \\(BB_1\\) 上，当二面角 \\(P-A_2C_2-D_2\\) 为 \\(150^\\circ\\) 时，求 \\(B_2P\\)。'
    ],
    figure: {
      title: '正四棱柱与侧棱上的给定点',
      points: { C: [0, 0, 0], D: [2, 0, 0], B: [0, 2, 0], A: [2, 2, 0], 'C₁': [0, 0, 4], 'D₁': [2, 0, 4], 'B₁': [0, 2, 4], 'A₁': [2, 2, 4], 'C₂': [0, 0, 3], 'D₂': [2, 0, 2], 'B₂': [0, 2, 2], 'A₂': [2, 2, 1], P: [0, 2, 3] },
      edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A₁', 'B₁'], ['B₁', 'C₁'], ['C₁', 'D₁'], ['D₁', 'A₁'], ['A', 'A₁'], ['B', 'B₁'], ['C', 'C₁'], ['D', 'D₁']],
      hidden: ['CD', 'DA', 'DD₁'], aux: [['B₂', 'C₂'], ['A₂', 'D₂'], ['A₂', 'C₂'], ['D₂', 'C₂'], ['P', 'A₂'], ['P', 'C₂']], faces: [['A', 'B', 'B₁', 'A₁']],
      labelOffsets: { C: [-17, 20], 'A₂': [18, 14], 'A₁': [-17, -11], 'C₂': [18, -12] }
    },
    figureCaption: '坐标与正四棱柱尺寸一致；P 取第（2）问的一个满足条件的位置 \\(P(0,2,3)\\)，另一位置 \\(P(0,2,1)\\) 也给出相同的 \\(B_2P\\)。',
    solution: [
      '以 C 为原点，\\(CD,CB,CC_1\\) 分别为 x、y、z 轴，则 \\(C_2(0,0,3),B_2(0,2,2),A_2(2,2,1),D_2(2,0,2)\\)。',
      '因为 \\(\\overrightarrow{B_2C_2}=(0,-2,1)=\\overrightarrow{A_2D_2}\\)，且两直线不重合，所以 \\(B_2C_2\\parallel A_2D_2\\)。',
      '设 \\(P(0,2,t),0\\leq t\\leq4\\)。平面 \\(A_2C_2D_2\\) 的一个法向量为 \\(\\vec n_0=(1,1,2)\\)，平面 \\(PA_2C_2\\) 的一个法向量可取 \\(\\vec n=(t-1,3-t,2)\\)。',
      '二面角为 \\(150^\\circ\\)，故法向量夹角余弦的绝对值为 \\(\\cos30^\\circ\\)。于是 \\(\\frac{|\\vec n\\cdot\\vec n_0|}{|\\vec n||\\vec n_0|}=\\frac6{\\sqrt6\\sqrt{2t^2-8t+14}}=\\frac{\\sqrt3}{2}\\)。',
      '化简得 \\(t^2-4t+3=0\\)，所以 \\(t=1\\) 或 \\(3\\)，均在棱 \\(BB_1\\) 上。两种位置均有 \\(B_2P=|t-2|=1\\)。'
    ],
    answer: '（1）见证明；（2）\\(B_2P=1\\)。',
    source: { title: '中国教育在线 · 2023年新课标Ⅰ卷原卷及原图', url: 'https://gaokao.eol.cn/zhidao/jingyan/202306/t20230612_2435570_2.shtml' }
  },
  {
    id: '2024-newstandard1-17', year: 2024, paper: '新课标Ⅰ卷', number: '17', chapter: 'angle', subtype: '位置关系与法向量求角',
    statement: [
      '如图，四棱锥 \\(P-ABCD\\) 中，\\(PA\\perp\\) 底面 \\(ABCD\\)，\\(PA=AC=2,BC=1,AB=\\sqrt3\\)。',
      '（1）若 \\(AD\\perp PB\\)，证明：\\(AD\\parallel\\) 平面 \\(PBC\\)；',
      '（2）若 \\(AD\\perp DC\\)，且二面角 \\(A-CP-D\\) 的正弦值为 \\(\\dfrac{\\sqrt{42}}7\\)，求 \\(AD\\)。'
    ],
    figure: {
      title: '四棱锥第二问的准确坐标模型',
      points: { D: [0, 0, 0], A: [Math.sqrt(3), 0, 0], C: [0, 1, 0], B: [Math.sqrt(3) / 2, 1.5, 0], P: [Math.sqrt(3), 0, 2] },
      edges: [['P', 'A'], ['P', 'B'], ['P', 'C'], ['P', 'D'], ['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
      hidden: ['PC', 'CD'], aux: [['A', 'C']], faces: [['P', 'A', 'B'], ['P', 'B', 'C']]
    },
    figureCaption: '仅按第（2）问及所得 \\(AD=\\sqrt3\\) 绘制，保持凸四边形顺序；第（1）问的 \\(AD\\perp PB\\) 没有叠加到本图。',
    solution: [
      '第（1）问：因为 \\(PA\\perp\\) 底面，所以 \\(PA\\perp AD\\)。又有 \\(AD\\perp PB\\)，而 \\(PA,PB\\) 是平面 \\(PAB\\) 内两条相交直线，因此 \\(AD\\perp\\) 平面 \\(PAB\\)，从而 \\(AD\\perp AB\\)。',
      '另一方面，\\(AB^2+BC^2=3+1=4=AC^2\\)，所以 \\(AB\\perp BC\\)。底面内 \\(AD,BC\\) 均垂直于 AB，故 \\(AD\\parallel BC\\)。又 \\(BC\\subset\\) 平面 \\(PBC\\)，而 \\(AD\\not\\subset\\) 平面 \\(PBC\\)，所以 \\(AD\\parallel\\) 平面 \\(PBC\\)。',
      '第（2）问只使用本问的 \\(AD\\perp DC\\)，不叠加第（1）问条件。设 \\(AD=a,DC=c=\\sqrt{4-a^2}\\)，取 \\(D(0,0,0),A(a,0,0),C(0,c,0),P(a,0,2)\\)。',
      '平面 \\(ACP\\) 的法向量可取 \\(\\vec m=(c,a,0)\\)，平面 \\(CPD\\) 的法向量可取 \\(\\vec n=(2,0,-a)\\)。由二面角正弦值，得其余弦绝对值为 \\(\\sqrt{1-\\frac{42}{49}}=\\frac{\\sqrt7}{7}\\)。',
      '所以 \\(\\frac{|\\vec m\\cdot\\vec n|}{|\\vec m||\\vec n|}=\\frac{c}{\\sqrt{a^2+4}}=\\frac{\\sqrt{4-a^2}}{\\sqrt{a^2+4}}=\\frac{\\sqrt7}{7}\\)。平方化简得 \\(a^2=3\\)，故 \\(AD=\\sqrt3\\)。'
    ],
    answer: '（1）见证明；（2）\\(AD=\\sqrt3\\)。',
    source: { title: '中国教育在线 · 2024年新课标Ⅰ卷原卷第4页', url: 'https://gaokao.eol.cn/shiti/sx/202406/t20240612_2616028_3.shtml' }
  }

  ,{
    id: '2023-new1-14', year: 2023, paper: '新课标Ⅰ卷', number: '14', chapter: 'area', subtype: '正四棱台的体积',
    statement: ['在正四棱台 \\(ABCD-A_1B_1C_1D_1\\) 中，\\(AB=2\\)，\\(A_1B_1=1\\)，\\(AA_1=\\sqrt{2}\\)，则该棱台的体积为________。'],
    solution: [
      '下底面是边长为 \\(2\\) 的正方形、上底面是边长为 \\(1\\) 的正方形。上、下底面中心的水平偏移等于侧棱在底面上的投影长度 \\(\\frac{\\sqrt{2}}{2}\\)，',
      '所以棱台的高 \\(h=\\sqrt{AA_1^2-\\left(\\frac{\\sqrt{2}}{2}\\right)^2}=\\sqrt{2-\\frac{1}{2}}=\\frac{\\sqrt{6}}{2}\\)。',
      '由棱台体积公式 \\(V=\\frac{h}{3}\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)=\\frac{1}{3}\\cdot\\frac{\\sqrt{6}}{2}\\times(4+1+2)=\\frac{7\\sqrt{6}}{6}\\)。'
    ],
    answer: '\\(\\dfrac{7\\sqrt{6}}{6}\\)。',
    source: { title: '学科网 · 2023年新课标Ⅰ卷第14题', url: 'https://m.renrendoc.com/paper/323153274.html' }
  },
  {
    id: '2023-new2-14', year: 2023, paper: '新课标Ⅱ卷', number: '14', chapter: 'area', subtype: '四棱锥截成棱台的体积',
    statement: ['底面边长为 \\(4\\) 的正四棱锥被平行于其底面的平面所截，截去一个底面边长为 \\(2\\)、高为 \\(3\\) 的正四棱锥，所得棱台的体积为________。'],
    solution: [
      '截去的小棱锥底面边长为 \\(2\\)，是原棱锥底面边长的一半，所以原棱锥的高为 \\(2\\times 3=6\\)，棱台的高为 \\(6-3=3\\)。',
      '由棱台体积公式，\\(V=\\frac{h}{3}\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)=\\frac{3}{3}\\times(16+4+\\sqrt{16\\times 4})=16+4+8=28\\)。'
    ],
    answer: '\\(28\\)。',
    source: { title: '学科网 · 2023年新课标Ⅱ卷第14题', url: 'https://m.renrendoc.com/paper/330307658.html' }
  },
  {
    id: '2022-new2-11', year: 2022, paper: '新高考Ⅱ卷', number: '11（多选）', chapter: 'area', subtype: '三棱锥的体积关系',
    statement: [
      '如图，四边形 \\(ABCD\\) 为正方形，\\(ED\\perp\\) 平面 \\(ABCD\\)，\\(FB\\parallel ED\\)，\\(AB=ED=2FB\\)，记三棱锥 \\(E-ACD\\)，\\(F-ABC\\)，\\(F-ABD\\) 的体积分别为 \\(V_1\\)，\\(V_2\\)，\\(V_3\\)，则（　　）',
      'A．\\(V_3=2V_2\\)　　B．\\(V_3=V_1\\)　　C．\\(V_1=V_2+V_3\\)　　D．\\(2V_1=3V_2\\)'
    ],
    solution: [
      '设正方形边长为 \\(a\\)，则 \\(ED=a\\)，\\(FB=\\dfrac{a}{2}\\)。\\(\\triangle ACD\\)，\\(\\triangle ABC\\)，\\(\\triangle ABD\\) 的面积均为 \\(\\dfrac{a^2}{2}\\)。',
      '\\(V_1=\\dfrac{1}{3}\\cdot\\dfrac{a^2}{2}\\cdot ED=\\dfrac{a^3}{6}\\)，\\(V_2=V_3=\\dfrac{1}{3}\\cdot\\dfrac{a^2}{2}\\cdot FB=\\dfrac{a^3}{12}\\)。',
      '所以 \\(V_1=V_2+V_3\\)，选 C。'
    ],
    answer: 'C',
    source: { title: '人人文库 · 2022年新高考Ⅱ卷第11题', url: 'https://m.renrendoc.com/paper/317266808.html' }
  },
  {
    id: '2019-national2-li-17', year: 2019, paper: '全国Ⅱ卷 · 理科', number: '17', chapter: 'perpendicular', subtype: '线面垂直与二面角',
    statement: [
      '如图，长方体 \\(ABCD-A_1B_1C_1D_1\\) 的底面 \\(ABCD\\) 是正方形，点 \\(E\\) 在棱 \\(AA_1\\) 上，\\(BE\\perp EC_1\\)。',
      '（1）证明：\\(BE\\perp\\) 平面 \\(EB_1C_1\\)；',
      '（2）若 \\(AE=A_1E\\)，求二面角 \\(B-EC-C_1\\) 的正弦值。'
    ],
    solution: [
      '（1）在长方体中，\\(B_1C_1\\perp\\) 平面 \\(ABB_1A_1\\)，而 \\(BE\\subset\\) 平面 \\(ABB_1A_1\\)，所以 \\(BE\\perp B_1C_1\\)。又已知 \\(BE\\perp EC_1\\)，且 \\(EC_1\\) 与 \\(B_1C_1\\) 是平面 \\(EB_1C_1\\) 内两条相交直线，所以 \\(BE\\perp\\) 平面 \\(EB_1C_1\\)。',
      '（2）设底面边长为 \\(a\\)，棱柱高为 \\(h\\)，\\(E(0,0,t)\\)。由 \\(BE\\perp EC_1\\) 得 \\(-a^2+t(h-t)=0\\)。由 \\(AE=A_1E\\) 得 \\(t=\\dfrac{h}{2}\\)，代入得 \\(h=2a\\)。',
      '取 \\(a=1\\)，则 \\(B(1,0,0)\\)，\\(C(1,1,0)\\)，\\(C_1(1,1,2)\\)，\\(E(0,0,1)\\)，\\(\\overrightarrow{EB}=(1,0,-1)\\)，\\(\\overrightarrow{EC}=(1,1,-1)\\)，\\(\\overrightarrow{EC_1}=(1,1,1)\\)。',
      '平面 \\(BEC\\) 的法向量 \\(\\boldsymbol n_1=\\overrightarrow{EB}\\times\\overrightarrow{EC}=(1,0,1)\\)，平面 \\(C_1EC\\) 的法向量 \\(\\boldsymbol n_2=\\overrightarrow{EC}\\times\\overrightarrow{EC_1}=(2,-2,0)\\)。',
      '所以 \\(\\cos\\theta=\\dfrac{|\\boldsymbol n_1\\cdot\\boldsymbol n_2|}{|\\boldsymbol n_1||\\boldsymbol n_2|}=\\dfrac{2}{\\sqrt{2}\\times 2\\sqrt{2}}=\\dfrac{1}{2}\\)，二面角为 \\(60^\\circ\\)，正弦值为 \\(\\dfrac{\\sqrt{3}}{2}\\)。'
    ],
    answer: '（2）\\(\\dfrac{\\sqrt{3}}{2}\\)。',
    source: { title: 'CSDN · 2019年全国Ⅱ卷理科第17题建系', url: 'https://blog.csdn.net/wanghai2018/article/details/140928231' }
  },
  {
    id: '2021-new1-12', year: 2021, paper: '新高考Ⅰ卷', number: '12（多选）', chapter: 'perpendicular', subtype: '正三棱柱中的动点',
    statement: [
      '在正三棱柱 \\(ABC-A_1B_1C_1\\) 中，\\(AB=AA_1=1\\)，点 \\(P\\) 满足 \\(\\overrightarrow{BP}=\\lambda\\overrightarrow{BC}+\\mu\\overrightarrow{BB_1}\\)，其中 \\(\\lambda\\in[0,1]\\)，\\(\\mu\\in[0,1]\\)，则（　　）',
      'A．当 \\(\\lambda=1\\) 时，\\(\\triangle AB_1P\\) 的周长为定值',
      'B．当 \\(\\mu=1\\) 时，三棱锥 \\(P-A_1BC\\) 的体积为定值',
      'C．当 \\(\\lambda=\\dfrac{1}{2}\\) 时，有且仅有一个点 \\(P\\)，使得 \\(AP\\perp BP\\)',
      'D．当 \\(\\mu=\\dfrac{1}{2}\\) 时，有且仅有一个点 \\(P\\)，使得 \\(A_1P\\perp BP\\)'
    ],
    solution: [
      '设 \\(B(0,0,0)\\)，\\(C(1,0,0)\\)，\\(A\\left(\\dfrac{1}{2},\\dfrac{\\sqrt{3}}{2},0\\right)\\)，\\(B_1(0,0,1)\\)，\\(A_1\\left(\\dfrac{1}{2},\\dfrac{\\sqrt{3}}{2},1\\right)\\)，则 \\(P=(\\lambda,0,\\mu)\\)。',
      'A 错误：\\(\\lambda=1\\) 时，\\(AP+PB_1=\\sqrt{1+\\mu^2}+\\sqrt{1+(1-\\mu)^2}\\)，随 \\(\\mu\\) 变化，周长不为定值。',
      'B 正确：\\(\\mu=1\\) 时 \\(P\\) 在线段 \\(B_1C_1\\) 上，\\(B_1C_1\\parallel BC\\)，所以 \\(P\\) 到平面 \\(A_1BC\\) 的距离为定值，体积为定值。',
      'C 正确：\\(\\lambda=\\dfrac{1}{2}\\) 时，\\(\\overrightarrow{AP}=\\left(0,-\\dfrac{\\sqrt{3}}{2},\\mu\\right)\\)，\\(\\overrightarrow{BP}=\\left(\\dfrac{1}{2},0,\\mu\\right)\\)，数量积为 \\(\\mu^2\\)，仅当 \\(\\mu=0\\) 时垂直，恰有一个点。',
      'D 正确：\\(\\mu=\\dfrac{1}{2}\\) 时，\\(\\overrightarrow{A_1P}=\\left(\\lambda-\\dfrac{1}{2},-\\dfrac{\\sqrt{3}}{2},-\\dfrac{1}{2}\\right)\\)，\\(\\overrightarrow{BP}=\\left(\\lambda,0,\\dfrac{1}{2}\\right)\\)，数量积为 \\(\\lambda^2-\\dfrac{\\lambda}{2}-\\dfrac{1}{4}=0\\)，解得 \\(\\lambda=\\dfrac{1+\\sqrt{5}}{4}\\in[0,1]\\)，恰有一个点。'
    ],
    answer: 'BCD',
    source: { title: '人人文库 · 2021年新高考Ⅰ卷第12题', url: 'https://m.renrendoc.com/paper/317266808.html' }
  }
]
