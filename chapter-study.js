'use strict';

// Chapter summaries and complete papers share the existing lesson/question records.
const chapterType = (title, recognize, route, example, warning) => ({title,recognize,route,example,warning});
const chapterPatterns = {
  geometry: {
    "1": [
      chapterType("矩阵运算与乘积次序",
        "看到 $AB$、$(AB)^T$，或者要把等式里的未知矩阵单独留在一边。", [
          "在每张表下写“几行乘几列”。左边的列数与右边的行数相同，才有下一步。",
          "求一格时，先用手指按住左边的一行，再选右边的一列。对应相乘后相加。",
          "遇到转置要把乘积倒序。解 $AX=B$ 时若 $A$ 可逆，从左边乘它的逆，最后把解放回去检查。",
        ],
        "一行 $(2,3)$ 配一列 $(3,4)^T$，结果只有一格，$2\\times3+3\\times4=18$。反过来相乘，结果却是两行两列。",
        "从 $AB=O$ 不能直接推出某张表全为零。比如 $(1,0)$ 乘 $(0,1)^T$ 就等于 0。"),
      chapterType("消元求解与参数讨论",
        "题目要找全部解，或者系数里有一个字母，换一个值解的情况就可能变。", [
          "把右边的数一起抄进增广矩阵，每次变换整行。",
          "遇到含参数的除数，先问它能否为 0。等于 0 和不等于 0 时要分别计算。",
          "把最后一行读回方程。若没有矛盾，数出主元和自由变量，再写所有解。",
        ],
        "消到最后若是 $(a-2)y=3$，当 $a=2$ 时变成 $0=3$，无解。其他时候才可除以 $a-2$，得 $y=3/(a-2)$。",
        "如果还剩 $0=0$，它只说明有一行多余。要数剩下几个未知数可以自由选，还得看其他行。"),
      chapterType("求逆与可逆性",
        "要求找出能把原操作完全撤销的矩阵，或解 $AXB=C$。", [
          "检查行数和列数是否相等。把单位矩阵接到右边。",
          "在整张表上做行变换。若左边化成 $I$，右边就是逆。若左边缺少主元，则没有逆。",
          "用原矩阵乘求出的逆，核对是否得到 $I$。方程中可逆的因子要在它所在的一侧消去。",
        ],
        "$A=\\operatorname{diag}(2,5)$ 把两个分量分别乘 2、5。撤销时分别乘 $1/2,1/5$，所以 $A^{-1}=\\operatorname{diag}(1/2,1/5)$。",
        "若 $A,B$ 均可逆，$AXB=C$ 先左乘 $A^{-1}$ 再右乘 $B^{-1}$，得 $X=A^{-1}CB^{-1}$。乘积求逆时也要留意次序。"),
      chapterType("分块计算",
        "在大表里能看见大片零、重复的小表，或只在对角线上出现非零块。", [
          "用横线和竖线把整块零隔出来，标出每块大小。",
          "两张表相乘时，对齐左边的列分组与右边的行分组，再做块行乘块列。",
          "碰到零块的乘积可以省掉。转置时既交换块的位置，也把每块里的行列互换。",
        ],
        "$M=\\operatorname{diag}(A,3)$ 的两个非对角块全为零。计算 $M^2$ 时，左上只剩 $A^2$，右下只剩 $3^2=9$。",
        "块本身也可能是矩阵。别随意把 $AB$ 写成 $BA$。分块对角矩阵求逆前，每个对角方块都要可逆。"),
    ],
    "2": [
      chapterType("行列式选法",
        "面对一个行列式，题目只问最终得到的数，或它关于参数的表达式。", [
          "二阶先试主对角乘积减副对角乘积。高阶先找有没有一行或一列只有很少几个非零数。",
          "零多就沿它展开。零少就用一行的倍数加到另一行，把对角线下方清成零。",
          "乘起对角线上的数，再按换行次数和行倍乘的倍数找回原值。",
        ],
        "$\\begin{vmatrix}1&2\\\\3&4\\end{vmatrix}$ 的第二行减第一行的 3 倍，变成 $(0,-2)$。这种倍加保持行列式，所以原值为 $1\\times(-2)=-2$。",
        "一次换行变一次号。若把整个 $n$ 阶矩阵乘 $k$，行列式会乘 $k^n$。四阶起要用展开或消元，三阶画斜线会漏项。"),
      chapterType("代数余子式与伴随矩阵",
        "看到 $M_{ij}$、$A_{ij}$、$A^*$，或要把同一行的代数余子式乘系数再相加。", [
          "划掉第 $i$ 行、第 $j$ 列，算剩下的行列式 $M_{ij}$。",
          "看 $i+j$ 是奇数还是偶数。奇数添负号，偶数保留，得到 $A_{ij}$。",
          "若把某行换成题给的系数，再沿该行展开，正好得到要求的和。求伴随矩阵则把各格的代数余子式排好再转置。",
        ],
        "对 $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，划掉第一行、第二列剩 3，所以 $M_{12}=3$。位置和为 3，故 $A_{12}=-3$，转置后它要放在伴随矩阵的左下角。",
        "可用 $AA^*=(\\det A)I$ 验算。只有 $\\det A\\ne0$ 时，才可以把伴随矩阵除以行列式来求逆。"),
      chapterType("克拉默法则与奇异情形",
        "方程与未知数一样多，题目指定用行列式，或只需要求某一个未知数。", [
          "抄出系数矩阵，算 $D=\\det A$。先核对它能不能作分母。",
          "若 $D\\ne0$，把想求的未知数所在列换成右边的常数列，算出 $D_j$，再取 $D_j/D$。",
          "若 $D=0$，改做消元。比较系数矩阵与增广矩阵的秩，看会不会出现矛盾。",
        ],
        "$x+y=3$、$x-y=1$ 给出 $D=-2$。想求 $x$，把第一列换成 3、1，得 $D_1=-4$，所以 $x=2$。",
        "每一列对应一个未知数。换行会改掉一整条方程的信息。$D=0$ 时既可能无解，也可能有无穷多解。"),
      chapterType("矩阵的秩与参数取值",
        "题目问矩阵有多少个独立方向，或参数怎样取时秩会下降。", [
          "把矩阵化成阶梯形，用主元的位置数出独立行。",
          "哪个式子变成 0 会让主元消失，就把对应参数值代回去单算。",
          "若仍拿不准，寻找一个非零的 $r$ 阶子式，并核对更高阶子式全为 0。",
        ],
        "$\\begin{pmatrix}1&2\\\\2&a\\end{pmatrix}$ 第二行减第一行的 2 倍，剩 $(0,a-4)$。当 $a=4$ 时秩为 1，其他时候两行都有主元，秩为 2。",
        "两行里有数字也可能是重复的信息。要在阶梯形上数非零行，行列式为 0 只能先说明方阵没有满秩。"),
    ],
    "3": [
      chapterType("向量夹角、面积与体积",
        "题目给几根箭头，要求方向、夹角、一块面的大小，或三根棱围出的体积。", [
          "先把每根箭头写成终点坐标减起点坐标。求夹角或投影看点积。",
          "求平行四边形面积就取叉积的长度。若是三角形，再除以 2。",
          "求体积就把叉积与第三根棱点乘，再取绝对值。结果为 0 表示三根箭头共面。",
        ],
        "两条垂直底边长 2 和 3，叉积长度为 6。第三条棱垂直底面，长 4，混合积的绝对值是 $6\\times4=24$。",
        "叉积给一根箭头，长度才是面积。求夹角时两个向量都必须非零。四面体体积还要把平行六面体体积除以 6。"),
      chapterType("建立直线与平面方程",
        "给出经过的点，还说明了沿哪个方向走，或者和哪张平面垂直。", [
          "写直线先找一根沿线的非零箭头。写平面先找一根垂直于平面的非零箭头。",
          "把题给的一点作为起点。直线用起点加参数乘方向，平面用位移点乘法向量等于 0。",
          "把给出的每个点代回去，检查平行或垂直关系是否也满足。",
        ],
        "过 $(1,2,3)$ 且垂直于 $z$ 轴的平面，法向量可以取 $(0,0,1)$。点法式只剩 $z-3=0$，就是高度为 3 的水平面。",
        "同一根箭头若用作直线方向，直线就沿它走。用作平面法向，它就直立在面上。"),
      chapterType("距离与夹角",
        "看到点到面、点到线、两条异面直线的最短距离，或直线与平面的角。", [
          "先画出最短的那一段。点到平面沿法向量，点到直线要作垂线。",
          "点面距离把坐标代入一般式，取绝对值后除以法向量长度。点到线的距离可用平行四边形面积除以底长。",
          "线面角取方向向量和法向量所成小角的余角。两线距离先区分相交、平行与异面。",
        ],
        "点 $(1,2,5)$ 到 $z=2$ 的距离是 $|5-2|=3$。同一个面写成 $2z-4=0$，代入得 6，还要除以法向量长度 2。",
        "把整个平面方程乘一个非零常数，几何距离不会变。若算出来变了，检查是否漏掉分母或绝对值。"),
      chapterType("投影与交线",
        "给两张曲面，问交线，或者要求把空间图形投到某个坐标面上。", [
          "求交线时要同时满足两个方程，优先把容易解出的坐标代进另一个式子。",
          "投到 $xy$ 面时，消去原来的 $z$，保留能使原条件成立的 $x,y$。",
          "投影落在 $z=0$ 的面内，写答案时补上这个条件。试一个边界点，检查原曲线能否到达它。",
        ],
        "球面 $x^2+y^2+z^2=4$ 和 $z=1$ 的交线满足 $x^2+y^2=3$。投到 $xy$ 面，半径还是 $\\sqrt3$，高度从 1 变为 0。",
        "单写 $x^2+y^2=3$ 放在三维里会得到整个柱面。消元时若出现平方根，还要保留开根号的范围。"),
    ],
    "4": [
      chapterType("线性表示与相关性",
        "想知道一根新箭头能不能由原来的几根拼出，或原来的箭头里有没有多余的。", [
          "把给出的箭头按列排成 $A$。要拼出目标 $b$，就找倍数 $X$ 让 $AX=b$。",
          "问有没有多余的箭头时，把目标换成零向量，找一组不全为零的倍数。",
          "把找到的倍数放回向量等式，逐个分量检查。若只能用全零倍数拼出零向量，原组就无关。",
        ],
        "能否用 $(1,0)$、$(0,1)$ 拼出 $(3,-2)$？横向要走 3，竖向倒走 2，所以 $3(1,0)-2(0,1)=(3,-2)$。",
        "向量个数超过所在空间的维数，一定相关。若刚好等于维数，还得检查方向有没有重复。"),
      chapterType("最大无关组、基与维数",
        "从一组向量中挑最少的几根，让原来的所有向量都能由它们表示。", [
          "按题目顺序把向量竖着排成列，再做行变换。",
          "每个非零行开头的主元在哪一列，就记下那一列的编号。",
          "回原表取出这些列，再把其余向量用它们表示出来。选出的根数就是生成空间的维数。",
        ],
        "给 $(1,0),(2,0),(0,1)$。阶梯形的主元落在第 1、3 列，留下水平和竖直两根。第 2 根是第 1 根的两倍，所以秩为 2。",
        "行变换用来找到列号。交答案时要用原来给的向量，因为行变换通常会改掉各个分量。"),
      chapterType("齐次与非齐次通解",
        "要求写出全部解、自由参数的个数，或找齐次方程组的基础解系。", [
          "消元后先查是否出现 $0=$ 非零常数。若有，直接得到无解。",
          "把每个没有主元的未知数设成自由参数。求齐次方向时，一次让一个参数为 1，其余取 0。",
          "非齐次有解时，先把自由参数都设成 0 找一条特解，再加上所有齐次方向的任意组合。",
        ],
        "$x+2y=1$，先让 $y=0$ 得 $(1,0)$。若 $y$ 增加 1，$x$ 就减少 2，所以通解为 $(1,0)+t(-2,1)$，$t$ 任取实数。",
        "同一非齐次方程的两条解相减，右端才抵消成 0。把它们相加时，右端也会加倍。"),
      chapterType("秩与解空间的证明",
        "出现矩阵乘积 $AB=O$，题目要证明两个秩的和不会太大。", [
          "先记 $A$ 有 $n$ 列，这也意味着 $B$ 有 $n$ 行。把 $B$ 的列分开看。",
          "每一列 $b_j$ 都满足 $Ab_j=\\mathbf0$，所以它们都住在齐次方程 $AX=\\mathbf0$ 的解空间里。",
          "这个空间最多有 $n-R(A)$ 个独立方向。因此 $R(B)\\le n-R(A)$，移项即得两秩之和的上界。",
        ],
        "若 $A$ 有 3 列且秩为 2，齐次解空间只有 $3-2=1$ 个独立方向。即使 $B$ 有十列，满足 $AB=O$ 时它的秩也至多为 1。",
        "此处的 $n$ 要看两矩阵相乘时衔接的维数。把它错记成 $A$ 的行数，得到的自由变量个数就会错。"),
    ],
    "5": [
      chapterType("特征值与特征空间",
        "题目问矩阵把哪些非零箭头变成自身的倍数，或者要找给定特征值对应的全部向量。", [
          "用 $\\lambda$ 表示要找的倍数。计算 $\\det(\\lambda I-A)$，令它等于 0 求根。",
          "把每个根分别放进 $(A-\\lambda I)X=\\mathbf0$，用消元找出自由变量。",
          "取所有非零解作为特征向量，最后检查 $AX$ 是否真的等于 $\\lambda X$。",
        ],
        "若 $A=\\operatorname{diag}(2,3)$，取 $\\lambda=2$，方程只要求第二个分量为 0。所以全部对应特征向量是 $(t,0)^T$，其中 $t\\ne0$。",
        "若一个根出现两次，还要看它有多少个独立方向。零向量属于特征子空间，但不能单独拿它当特征向量。"),
      chapterType("相似对角化与矩阵幂",
        "想换一组基，让每个方向各自伸缩，或要求矩阵的很高次幂。", [
          "先数能找到几根线性无关的特征向量。$n$ 阶方阵需要 $n$ 根。",
          "把它们排成 $P$ 的列，按相同次序把特征值放在 $\\Lambda$ 的对角线上。",
          "检查 $AP=P\\Lambda$，再用 $A^k=P\\Lambda^kP^{-1}$。对角阵求幂只要给每个对角数求幂。",
        ],
        "若 $Au=3u$、$Av=v$，且 $u,v$ 构成二维的一组基，那么 $A^4u=81u$、$A^4v=v$。把输入拆到这两根轴上，就能直接算四次变换。",
        "互不相同的 $n$ 个特征值足以保证对角化。若有重根，要数独立向量。例如单位矩阵虽有重根，仍有足够多的独立方向。"),
      chapterType("施密特正交化",
        "给出一组无关向量，要把它们改成互相垂直、可能还要求长度为 1 的向量。", [
          "先留第一根。处理下一根时，找出它沿已保留各方向的投影。",
          "把这些投影从新向量中减掉，得到垂直的剩余部分。以后使用的是已经处理好的方向。",
          "若还要求标准正交，最后把每一根除以自身长度。检查不同向量内积为 0，每根与自身内积为 1。",
        ],
        "新向量 $(3,4)$ 沿 $(2,0)$ 的投影倍数是 $6/4$。减去 $(6/4)(2,0)=(3,0)$，剩 $(0,4)$。再除以 4 就得到 $(0,1)$。",
        "投影系数的分母是旧向量的长度平方。直接除以长度只得到带符号的投影长度，还要配单位向量才能相减。"),
      chapterType("实对称矩阵的正交对角化",
        "给出实对称矩阵，题目指定用正交矩阵来换基，使结果成为对角矩阵。", [
          "求每个特征值及对应的独立特征向量。不同特征值之间已经正交。",
          "同一个重根里若选出的向量互相不垂直，先在这一组里做施密特正交化。",
          "把每根向量单位化后组成 $Q$，依次核对 $Q^TQ=I$ 和 $Q^TAQ=\\Lambda$。",
        ],
        "$u=(1,1)^T$ 与 $v=(1,-1)^T$ 的点积是 0，长度却都是 $\\sqrt2$。先各除以 $\\sqrt2$，才能用它们组成正交矩阵。",
        "普通换基只要求 $P$ 可逆。想用转置代替求逆，还得让所有列互相垂直且各自长 1。"),
    ],
    "6": [
      chapterType("二次型化标准形",
        "二次式里出现 $xy$ 等交叉项，题目要换变量把它们消掉。", [
          "先写对称矩阵。把平方项系数放在对角线上，把每个交叉项的系数平分到两个对称位置。",
          "若只要求标准型，可以先配平方。若指定正交变换，就用单位正交特征向量作新轴。",
          "把新旧变量的关系写出来，确认换得回去。若 $X=CY$，新矩阵为 $C^TAC$。",
        ],
        "$x^2+4xy+3y^2=(x+2y)^2-y^2$。令 $u=x+2y$、$v=y$，得 $u^2-v^2$。还能用 $x=u-2v$、$y=v$ 换回去。",
        "合同变换在左边用 $C^T$，相似变换在左边用 $C^{-1}$。只有正交时这两种左因子才相等。"),
      chapterType("正定性与含参数范围",
        "问非零输入时二次型能否始终为正，或参数落在哪一段时正定。", [
          "把二次型写成实对称矩阵，先检查交叉项的系数有没有平分。",
          "从左上角的一格开始，逐阶写出顺序主子式，要求每一个严格大于 0。也可以检查所有特征值是否都为正。",
          "同时满足所有条件的参数才留下。最后把临界值单独代一次，判断能否取等号。",
        ],
        "$\\begin{pmatrix}1&t\\\\t&1\\end{pmatrix}$ 的两个顺序主子式为 1 和 $1-t^2$。后者要大于 0，所以 $-1<t<1$。端点会让行列式等于 0。",
        "只看整个行列式会漏掉前面的条件。判断半正定时，也不能把顺序主子式的严格大于号全部改成大于等于号就结束。"),
      chapterType("惯性指数与规范形",
        "要求数清正、负平方项，或问两个实二次型能否通过可逆线性变换互相转换。", [
          "先消掉交叉项，化为若干平方项的和或差。",
          "分别数正系数、负系数和零系数的个数。前两项就是正、负惯性指数。",
          "把非零系数的绝对值开平方，吸收到新变量里，系数就只剩 $1$ 或 $-1$。同维数时比较两种惯性指数。",
        ],
        "$4x^2-9y^2$ 令 $u=2x$、$v=3y$，得到 $u^2-v^2$。一正一负，秩为 2，无法变成两个正平方项的和。",
        "惯性定理保证正负项的个数。例子里系数从 4 和 $-9$ 变为了 1 和 $-1$，数值本身可以变化。"),
      chapterType("曲面识别与截痕",
        "给出三元二次方程，要求说出图形、轴的方向，或与某个平面的交线。", [
          "先移项、配方。若有交叉项，可先正交换轴。整理出中心或顶点的位置。",
          "固定一个坐标，查看留下的是圆、椭圆、双曲线、抛物线，还是根本没有实数点。",
          "比较不同高度上的截面，尤其看中间会不会断开，再判断曲面的种类和朝向。",
        ],
        "$x^2+y^2-z^2=1$ 固定 $z=c$ 后变成 $x^2+y^2=1+c^2$。所有高度都有圆，最细处半径也有 1，所以是沿 $z$ 轴的单叶双曲面。",
        "先看右端的数。若把例子右端改为 $-1$，就有 $x^2+y^2=z^2-1$，中间一段没有截面，变成双叶。"),
    ],
  },
  calculus: {
    "1": [
      chapterType("定义域与复合函数",
        "式子里有根号、分母、对数，或者一条函数规则套着另一条。", [
          "从最里面向外看，逐条写出条件。分母不能为 0，实数的偶次根号里至少为 0，对数里面要大于 0。",
          "把条件画到同一条数轴上，留下每条都满足的部分。若是复合函数，内层算出的值还要能交给外层。",
          "实际代入每个边界值，能算的端点用方括号，不能算的用圆括号。",
        ],
        "$\\sqrt{x-1}/(x-2)$ 先要求 $x\\ge1$，再去掉 2。1 代进去得到 0，能保留。最后是 $[1,2)\\cup(2,+\\infty)$。",
        "即使分子分母可以约分，原来使分母为 0 的输入仍要排除。"),
      chapterType("奇偶、单调与反函数",
        "题目问图像是否对称、在什么区间上升，或能否由结果找回输入。", [
          "判奇偶先看 $x$ 和 $-x$ 能否成对取到，再比较 $f(-x)$ 与 $f(x)$、$-f(x)$。",
          "判单调先划定区间，把较小和较大的输入分别代进去比输出。",
          "求反函数先确保每个实际输出只对应一个输入，解出原来的输入，再把原值域写成新定义域。",
        ],
        "$x^2$ 在全体实数上，输入 2 和 $-2$ 都得 4。限制 $x\\ge0$ 后只剩 2，所以这时反函数为 $\\sqrt x$，也只接收非负数。",
        "限定范围后要重新判断性质。只留下右半轴的平方函数能求反函数，但左右对称的定义域已经被切掉一半。"),
      chapterType("极坐标互化与图形",
        "给出距离 $r$ 和角度 $\\theta$，要换成横纵坐标，或要认出一条曲线。", [
          "先标正横轴，判断点在哪一侧。横向为 $r\\cos\\theta$，纵向为 $r\\sin\\theta$。",
          "在曲线方程里凑出这两个量，或把 $r^2$ 换成 $x^2+y^2$。",
          "配方读出圆心和半径，再检查原点是否取到、角度区间是否重复画过同一段。",
        ],
        "$r=2\\cos\\theta$ 两边乘 $r$，得到 $x^2+y^2=2x$。把 $2x$ 移到左边再同加 1，得到 $(x-1)^2+y^2=1$，圆心在 $(1,0)$。",
        "平方可能把正负两种都收进来，乘 $r$ 可能多出原点。把可疑的位置放回原式检查。"),
    ],
    "2": [
      chapterType("极限计算的路线选择",
        "先试代入，却出现 $0/0$、两个无穷量相减，或有一个因子不停摆动。", [
          "先写清从左边、右边还是两边趋近，分别看各部分趋向哪里。",
          "多项式先找共同因子，根式差先乘对应的和，分式在远处可同除最高次幂。",
          "有振荡时尝试把绝对值压到一个趋于 0 的量以下。遇到相减时，留意最先出现的那一项会不会被抵掉。",
        ],
        "求 $\\lim_{x\\to0}\\sin(4x)/x$。把分母凑成 $4x$，外面补一个 4。括号内的 $\\sin(4x)/(4x)$ 趋于 1，所以答案为 4。",
        "两个量相减时，若只把各自最主要的部分换掉，就可能把真正决定结果的小差也抹掉。"),
      chapterType("数列极限与存在性",
        "下一项由上一项算出，题目既要证明会收敛，又要找出收敛到哪个数。", [
          "写前几项帮助猜方向，再证明整列不会越过某个界。",
          "用相邻项作差判断升降。单调且朝前进方向有界，就能保证极限存在。也可以用两边趋于同一数的量来夹。",
          "确认存在以后，把相邻项的极限都写成 $L$，解方程，并用原来范围筛掉不可能的根。",
        ],
        "从 0 开始，每次和 2 取平均，得到 $0,1,1.5,1.75,\\ldots$。每一步都往上且不超过 2，所以可写 $L=(L+2)/2$，得 $L=2$。",
        "只解方程会有风险。每次把 1 变成相反数，虽能从 $L=-L$ 算出 0，原数列却一直在 1 与 $-1$ 之间跳动。"),
      chapterType("连续、间断与参数",
        "分段规则在某处碰头，题目问能否接上，或让你选一个合适的常数。", [
          "暂时遮住连接点，分别用左边和右边的规则求极限。",
          "两边到达同一有限高度时，再看点上实际取了什么值。",
          "只差中间一格就能补上。两侧高度不同是跳跃，一侧无限升降或振荡时也要单独分辨。",
        ],
        "当 $x\\ne0$ 时 $f(x)=\\sin(2x)/x$，另给 $f(0)=a$。左右都趋于 2，取 $a=2$ 才能连续。",
        "点上的值可以单独指定，左右极限却由附近的输入决定。只代连接点一次会漏掉两边的情况。"),
      chapterType("零点与闭区间性质",
        "题目要求证明中间至少有一个解，或保证一定能取到最大、最小值。", [
          "先确认整段从左端到右端连续，尤其检查分母和分段点。",
          "想找零点，先算两端高度是否异号。想找最大最小值，先看区间是不是有限且包含两端。",
          "写清定理保证了什么。要断定只有一个根，还要补上严格单调等理由。",
        ],
        "$f(x)=x^2-2$ 在 $[1,2]$ 连续。左端得 $-1$，右端得 2，0 在中间，所以至少有一个 $c\\in(1,2)$ 使 $c^2=2$。",
        "两端同号时仍可能有根。$x^2$ 在 $[-1,1]$ 两端都是 1，中间却能取到 0。"),
    ],
    "3": [
      chapterType("分段点可导与导数定义",
        "指定位置刚好是分段的接头、绝对值的尖角，或题目要求按定义求导。", [
          "先代入这个位置得到实际函数值，再看左右极限能否同时接上。",
          "接得上才继续。用附近值减去点上的值，再除以输入改变量 $h$。",
          "让 $h$ 分别从负侧和正侧趋于 0。两次得到同一个有限数，才有导数。",
        ],
        "对 $f(x)=|x|$，$f(0)=0$。右边差商 $|h|/h=1$，左边却为 $-1$。所以图像在 0 连着，在那里却不可导。",
        "两段各自的导数只能描述各自的内部。接头处的差商必须使用题目规定的那个函数值。"),
      chapterType("复合求导与高阶导数",
        "括号里面还有函数，或题目让同一表达式连续求几次导。", [
          "从最外层读到最里面，给每层起个名字，看看谁依赖谁。",
          "对复合函数，把各层的变化率乘起来。对乘积，每次分别让一个因子求导，再相加。",
          "求高阶导数时先算前两三次，找出重复的倍数或循环。乘积也可以按莱布尼茨公式分配求导次数。",
        ],
        "$y=\\sin(x^2)$。外层正弦求导得到 $\\cos(x^2)$，内层平方求导得到 $2x$，所以 $y'=2x\\cos(x^2)$。",
        "若再求一次，前面的 $2x$ 也会变。用乘积法则得到 $y''=2\\cos(x^2)-4x^2\\sin(x^2)$。"),
      chapterType("隐函数与参数方程",
        "等式把 $x,y$ 写在一起，或横、纵坐标都由同一个参数 $t$ 给出。", [
          "隐函数求导时，凡是对含 $y$ 的部分求导，都要考虑 $y$ 也依赖 $x$。",
          "若两坐标由 $t$ 给出，在 $x'(t)\\ne0$ 时，先算 $y'(t)/x'(t)$。",
          "要二阶导，先对刚算出的整个斜率按 $t$ 求导，再除以 $x'(t)$。",
        ],
        "$x=t^2$、$y=t^3$，当 $t>0$ 时，斜率为 $3t^2/(2t)=3t/2$。再求一次得到 $(3/2)/(2t)=3/(4t)$。",
        "两次求导中间要把斜率作为整体。直接用 $y''(t)/x''(t)$ 会得到另一种量。"),
      chapterType("相关变化率与微分近似",
        "几个量一起随时间变化，已知其中一个变化多快，想求另一个，或估计小幅变动。", [
          "用还会变化的字母列出关系，例如 $S=\\pi r^2$。",
          "对时间求导，再代入题目指定那一刻的数，给结果添上正确的单位。",
          "若题目问小改变量，用变化率乘小步长来估，写上近似号。",
        ],
        "半径为 3 厘米时，若每秒增加 2 厘米，面积的变化率为 $2\\pi\\times3\\times2=12\\pi$ 平方厘米每秒。再过 0.01 秒，面积约增 $0.12\\pi$ 平方厘米。",
        "先把 $r$ 固定成 3 再求导，算出的导数会是 0。先用字母保留变化关系。"),
    ],
    "4": [
      chapterType("积分上限函数与求导",
        "积分的上端或下端出现了 $x$，题目却让你求导。", [
          "先找积分用的是哪个字母，再看 $x$ 是否也出现在中间的高度里。",
          "若只有上端变化，把上端的值交给被积函数，再乘上端的导数。",
          "下端也变时，按同样方法计算下端的贡献，再从上端贡献中减掉它。被积式另含 $x$ 时先试拆开。",
        ],
        "$F(x)=\\int_0^{x^2}t\\,dt$。在终点 $t=x^2$ 时高度为 $x^2$，终点移动速度为 $2x$，相乘得 $F'(x)=2x^3$。",
        "沿途的位置 $t$ 只在积分号里跑动。上限 $x^2$ 才决定停在哪里，别漏掉它的导数。"),
      chapterType("换元积分",
        "一个括号或指数反复出现，旁边还有一项很像它的导数。", [
          "给这个整体取名 $u$，写出 $du$，对照原式看是否只差一个常数倍。",
          "若有上下限，把两端分别代进新变量。若没有上下限，算完要把 $u$ 换回原字母并加常数。",
          "新积分里每一项都要能用新字母表示。最后可求导或代端点核对。",
        ],
        "求 $\\int_0^2 2xe^{x^2}\\,dx$，取 $u=x^2$ 后 $du=2x\\,dx$，两端从 0、2 改为 0、4，所以结果为 $e^4-e^0=e^4-1$。",
        "同一行里若已经写了 $du$，上下限也应当是 $u$ 的取值。把终点 2 原样照搬会少算一段。"),
      chapterType("分部积分与有理函数",
        "一个因子求导后会变简单，或者分子分母都是多项式。", [
          "乘积题先挑一个求导后会变短的部分作 $u$，剩下的部分要容易找到原函数 $v$。",
          "写 $uv-\\int v\\,du$，把剩下的积分做完。若是有理分式，先比较分子分母的次数。",
          "分子次数过高先做除法，再把剩下的真分式拆成简单几项，通分核对后分别积分。",
        ],
        "算 $\\int xe^x\\,dx$。让 $x$ 求导变为 1，$e^x$ 积分仍是 $e^x$，便有 $xe^x-\\int e^x\\,dx=(x-1)e^x+C$。",
        "分部积分里的减号从移项而来。拆分式时，如果有重复因子，各次幂对应的分式都要留位置。"),
      chapterType("反常积分",
        "上下限有无穷远，或区间里有一处函数值会无限增大或减小。", [
          "先在数轴上标出所有有问题的位置。若问题在中间，先把积分切开。",
          "每一段先用有限、安全的端点计算，再让它从对应的一侧靠近原来的端点。",
          "逐一核对这些极限是否都是有限数。所有部分都有有限值，才能相加。",
        ],
        "从 1 到无穷远积分 $1/x^2$，先积到 $R$ 得 $1-1/R$，极限为 1。若从 0 积到 1，先从 $\\varepsilon$ 开始，得 $1/\\varepsilon-1$，反而发散。",
        "同一幂函数在两头的表现不同。$\\int_{-1}^1 dx/x$ 两侧分别发散，即使对称切开刚好相消也不能算作收敛。"),
    ],
    "5": [
      chapterType("一阶方程识别",
        "方程最高只有一阶导数，要从变化规律找回一条函数，可能还给了起点。", [
          "若右边是只含 $x$ 的因子乘只含 $y$ 的因子，试着分开。做除法前，把除数等于 0 的情况单独试一遍。",
          "若右边只依赖 $y/x$，试 $y=ux$。若能写成 $y'+Py=Q$，试把左边凑成一个乘积的导数。",
          "先求含常数的解，再把起点代进去。把答案和导数一起放回原式验算，并看在哪个区间成立。",
        ],
        "$y'+y=2$ 两边乘 $e^x$，得到 $(e^xy)'=2e^x$。积分得 $e^xy=2e^x+C$，所以 $y=2+Ce^{-x}$。",
        "若为分离变量而除以 $y$，就已经假设它非零。最后别漏查 $y=0$ 能否使原方程成立。"),
      chapterType("高阶降阶",
        "题目给了二阶或更高阶导数，却直接少了某个字母，可以先求低一阶的量。", [
          "若只出现 $x,y',y''$，先把 $y'$ 取名 $p(x)$，这样 $y''=p'(x)$。",
          "若只出现 $y,y',y''$，在适合的区间令 $y'=p(y)$。这时按链式法则写 $y''=p\\,dp/dy$。",
          "求出 $p$ 后，回到 $y'=p$ 继续求 $y$，每次积分各留一个常数。",
        ],
        "$y''=2$ 先积分得 $y'=2x+C_1$，再积分得 $y=x^2+C_1x+C_2$。若 $y'(0)=1$、$y(0)=3$，答案就是 $x^2+x+3$。",
        "当 $p$ 依赖 $y$ 时，$dp/dx$ 里还有一个 $dy/dx$。它正好就是 $p$，这一因子很容易漏掉。"),
      chapterType("常系数齐次方程",
        "各阶导数前面都是固定的数，方程右端是 0，目标是找全部解。", [
          "试 $y=e^{rx}$，把一阶、二阶导分别换成 $re^{rx}$ 和 $r^2e^{rx}$。",
          "除去共同的指数因子，解特征方程。看是两个不同实根、重复实根，还是一对共轭复根。",
          "写出足够多的独立解再组合。复根对应实解中的正弦和余弦。若有初值，最后确定系数。",
        ],
        "$y''-2y'+y=0$ 得 $(r-1)^2=0$。根 1 重复两次，取 $e^x$ 和 $xe^x$ 两条解，所以通解为 $(C_1+C_2x)e^x$。",
        "同一个指数函数写两次，两个系数会合并，实际只剩一个自由常数。重根要补出独立的另一条解。"),
      chapterType("非齐次方程与共振",
        "右边多了一个给定的函数，试着代入相同形式却在左边得到 0。", [
          "先把右边换成 0，求出齐次通解。",
          "按右边的指数、多项式或三角形式猜一条特解。若与齐次解重复，按相应根的重数补乘 $x$ 的幂。",
          "代回原方程求出未知系数，再把特解与齐次通解相加。",
        ],
        "$y'-y=e^x$ 若试 $Ae^x$，左边为 0。改用 $Axe^x$，左边变成 $Ae^x$，所以 $A=1$。加上齐次解，得到 $y=(x+C)e^x$。",
        "特解只给出其中一种可能。题目若问通解，记得把可以任意调整的齐次部分也写进去。"),
    ],
    "6": [
      chapterType("利用洛必达法则求极限",
        "待求极限能改成分式，分子分母同时趋于 0，或绝对值都趋于无穷。", [
          "先确认是哪一种未定式。遇到正底数的幂可以先取对数，乘积可把一个因子改成分母的倒数。",
          "确认目标附近去掉中心后上下两部分分别可导，分母导数非零。把分子、分母各求一次导。",
          "检查新商是否有极限。若还想继续求导，先重新检查条件。做过取对数这一步时，最后恢复原来的幂。",
        ],
        "$x\\to0$ 时，令 $y=(1+x)^{1/x}$。先看 $\\ln y=\\ln(1+x)/x$，属于 $0/0$。分别求导后得 $1/(1+x)\\to1$，所以 $y\\to e$。",
        "导数之比没有极限时，回到原式试试拆项或夹逼。洛必达法则计算的是两个导数的比，别对整个分式套商法则。"),
      chapterType("利用泰勒公式求极限与估值",
        "几个很接近的量相减，或题目问用多项式近似时最多会偏多少。", [
          "先圈出要靠近的点 $a$，把步长写成 $h=x-a$。看看分母是几次，哪些低次项会被抵消。",
          "把各项展开到能看见第一项非零系数的程度。若内层是 $x^2$，换回后重新数幂次。",
          "求极限时，用小 $o$ 留住比主要项更小的误差。要保证数值精度时，用下一阶导数的上界估计拉格朗日余项。",
        ],
        "$\\ln(1+x)$ 的前三个非零项为 $x-x^2/2+x^3/3$。再减 $x$、加 $x^2/2$，一次和二次都消掉，除以 $x^3$ 后极限为 $1/3$。",
        "两个写法相同的小 $o$ 可以代表不同函数。估计误差时要找整段上的导数上界，不能只代入展开点。"),
      chapterType("微分中值定理的证明题",
        "题目要求证明中间至少有一点，让某个导数等式成立。", [
          "把目标全部移到一边，想想它像哪个函数的导数。必要时给它乘一个不会为 0 的因子。",
          "检查新函数在闭区间连续、在开区间可导。用罗尔定理还要核对两端一样高。",
          "套定理得到某个中间点，再把辅助函数换回原函数。若两个导数要用同一点，可以考虑柯西中值定理。",
        ],
        "想得到 $f'(\\xi)=f(\\xi)$，试 $F(x)=e^{-x}f(x)$。因为 $F'=e^{-x}(f'-f)$，若满足罗尔条件，就能从 $F'(\\xi)=0$ 除去正的指数因子，得到目标。",
        "分别套两次中值定理，只能分别得到某个点。它们未必相同。若要保证是两个不同点，可在互不相交的开区间里分别找。"),
      chapterType("单调、凹凸与拐点",
        "题目问上升下降、向上还是向下弯，或者哪一点换了弯曲方向。", [
          "先画数轴，划开函数没有定义的地方，再标一阶、二阶导数为零或不存在的位置。",
          "分别记录两行符号。一阶导正负看升降，二阶导正负看斜率是在变大还是变小。",
          "要写拐点，核对原曲线在这里连续，两侧凹凸也确实改变，再代回原式求纵坐标。",
        ],
        "$x^4$ 有二阶导 $12x^2$，两边都正，原点没有换弯。$x^3$ 有二阶导 $6x$，左负右正，原点就是拐点。",
        "本课把向上弯、斜率递增的形状记作凹弧。判断时可以同时写出二阶导数符号。断点没有曲线上连续相接的那个点。"),
      chapterType("函数极值与最值应用",
        "题目要选租金、长度或数量，让收益最高、成本最低，或者问闭区间最大最小值。", [
          "先把想要最大或最小的量写成一个变量的函数，注明这个变量允许取什么值。",
          "找出内部驻点、内部不可导点和能取到的端点。用导数变号判断各候选附近怎样变化。",
          "将候选位置代回目标函数比大小。若只能取整数，检查临近整数和边界是否合适，最后换回题目问的量。",
        ],
        "50 套公寓月租 720 元时租满，每涨 40 元少租一套，每套维护费 80 元。涨 $n$ 次的净收入为 $(640+40n)(50-n)=43560-40(n-17)^2$。平方取 0 时最高，所以月租为 $720+40\\times17=1400$ 元。",
        "驻点是候选位置。只知道一个地方导数为 0，仍要检查方向和可行范围。题目问月租时，最后要从涨价次数换回元。"),
      chapterType("渐近线与完整描图",
        "图像在某处断开，或想知道曲线向远处延伸时靠近哪条直线。", [
          "在有限的缺口旁分别算左右极限。只要一侧趋于正无穷或负无穷，就画相应竖线。",
          "左右两个无穷方向分别检查。若高度趋于常数就画水平线。否则先算 $f(x)/x$ 的极限，再算减掉斜率项后还剩多少。",
          "补上与坐标轴的交点、极值和拐点。对照导数符号和渐近线，把每段连起来。",
        ],
        "$f(x)=x+1/x$ 在 0 附近向两头无限延伸，所以有 $x=0$。远处再减去 $x$，只剩趋于 0 的 $1/x$，所以斜渐近线是 $y=x$。",
        "分母为 0 也可能只是一个空洞。远处越来越近也允许途中穿过渐近线。"),
      chapterType("曲率与曲率圆",
        "问曲线在哪儿弯得更急，或要求与曲线在某一点贴合的圆。", [
          "判断给的是 $y=f(x)$ 还是参数方程。分别求一阶和二阶导数，再代入给定位置。",
          "算曲率时把切线转过的角度和沿路走过的长度一起考虑。直角坐标下分母是 $(1+y'^2)^{3/2}$。",
          "若 $K>0$，半径取 $1/K$，从给定点沿法线向曲线弯进去的一侧量这段距离，得到圆心。",
        ],
        "$y=x^2$ 在原点有 $y'=0$、$y''=2$，所以 $K=2$，半径为 $1/2$。图像向上弯，圆心为 $(0,1/2)$，圆方程是 $x^2+(y-1/2)^2=1/4$。",
        "一般位置还要除以含斜率的分母。若 $K=0$，就没有半径有限的曲率圆。"),
      chapterType("方程根的存在性与个数",
        "要求证明一个方程有几个实根，尤其是“恰有一个”。", [
          "先把方程整理成 $F(x)=0$。找一段连续且两端异号的区间，证明至少有一根。",
          "再看导数是否一直同号。若根有好几个，可以用相邻根之间至少有一个导数零点来限制根的个数。",
          "把至少几个和至多几个合在一起。若有参数，就观察最高点、最低点什么时候碰到横轴。",
        ],
        "$F(x)=x+e^x$ 在 $-1$ 处是 $-1+1/e<0$，在 0 处为 1。连续保证中间有根。又因 $F'=1+e^x>0$，整条曲线严格递增，所以只有这一个实根。",
        "只证明单调能排除第二个根，还需说明第一个根确实能找到。草图适合找区间，再用定理说明。"),
    ],
    "7": [
      chapterType("直角坐标面积与切线围域",
        "要算两条或多条曲线之间的面积，有时边界还包含一条切线。", [
          "先联立方程找交点。若含切线，先找切点，利用切点和斜率写直线方程。",
          "比较竖着切和横着切。选能少换几次边界的方向，标出开始和结束的位置。",
          "竖条用上减下乘 $dx$，横条用右减左乘 $dy$。上下或左右交换的位置要分段。",
        ],
        "$y=2x$ 与 $y=x^2$ 相交于 $x=0,2$。中间取 1 试算，直线更高。面积为 $\\int_0^2(2x-x^2)\\,dx=4-8/3=4/3$。",
        "总面积按每条的实际长度算。若发现一段条高为负，重新检查这一段谁在上面。"),
      chapterType("参数与极坐标面积",
        "边界用同一个 $t$ 描述两个坐标，或用角度和半径来描述。", [
          "参数式先找到对应的起点、终点及行进方向，把 $dx$ 写成 $x'(t)\\,dt$。",
          "极坐标先跟射线转一遍，确认角度范围能把区域扫完且只扫一次。",
          "扇形用半径平方乘小角度再除以 2。环形区域用外平方减内平方。求共同部分时逐段看哪条边界更靠内。",
        ],
        "心形线 $r=a(1+\\cos\\theta)$ 在 0 到 $2\\pi$ 扫一遍。平方展开后，常数项积得 $2\\pi$，余弦项积得 0，余弦平方积得 $\\pi$。乘回 $a^2/2$，面积为 $3\\pi a^2/2$。",
        "参数跑一遍，图形有时已经走了两遍。遇到负极径或中途折返，先画方向再选范围。"),
      chapterType("已知截面与圆盘、圆环体积",
        "立体各处截面已知，或一个区域旋转后得到实心或中间有洞的形状。", [
          "先在某个位置试切一片。用圆盘或圆环时，切片要垂直于旋转轴。",
          "从轴量到最远处得到 $R$，量到最近处得到 $r$，截面积为 $\\pi(R^2-r^2)$。若经过轴，内半径为 0。",
          "其他形状也一样，用当处真实截面积乘厚度，沿着整个范围积分。",
        ],
        "半径 $a$ 的球在位置 $x$ 的截面半径平方是 $a^2-x^2$。从 $-a$ 到 $a$ 累加圆面积，$V=\\pi\\int_{-a}^a(a^2-x^2)\\,dx=4\\pi a^3/3$。",
        "若区域跨过转轴，左右两侧可能扫过同一片空间。先把重叠部分合并，别算两次。"),
      chapterType("柱壳法与非坐标轴旋转",
        "绕某条直线旋转，垂直切需要反解函数，平行切却能直接读出一根条的高度。", [
          "画一条平行于转轴的窄条，想象它转一圈变成薄薄的纸筒。",
          "找出筒的半径、筒高和厚度。绕 $x=c$ 时半径是 $|x-c|$，从转轴起量。",
          "用周长乘筒高，再乘厚度。若轴两侧都有条带，先检查是否重复扫到相同的壳。",
        ],
        "$x^2\\le y\\le x$ 绕纵轴转。半径为 $x$，高为 $x-x^2$，所以 $V=2\\pi\\int_0^1x(x-x^2)\\,dx=2\\pi(1/3-1/4)=\\pi/6$。",
        "壳高来自上下边界的差，半径来自条带到轴的距离。轴换了位置时，要重新量半径。"),
      chapterType("曲线弧长",
        "问题问沿曲线走过的实际长度，或者一段参数曲线绕完一圈有多长。", [
          "先确定起点终点，尤其要找到实际走完一次的参数范围。",
          "两个坐标的微小变化按勾股关系合成 $ds$。把平方从根号里提出时，先保留绝对值。",
          "用这一段上的正负号去掉绝对值。若图形对称，先算不重叠的一段，再乘段数。",
        ],
        "星形线 $x=a\\cos^3t,y=a\\sin^3t$，$a>0$。第一象限内弧长微元为 $3a\\sin t\\cos t\\,dt$。从 0 到 $\\pi/2$ 积得 $3a/2$，四段合起来是 $6a$。",
        "路走回来也要增加路程。如果题目问曲线自身的弧长，参数重复经过的段要去掉。"),
      chapterType("旋转体侧面积",
        "一条曲线绕轴旋转，要算生成的那层外皮有多大。", [
          "把轮廓上很短的一段当作带子的斜宽，用弧长 $ds$ 表示。",
          "从该点向旋转轴作垂线，长度就是半径 $\\rho$。",
          "绕一圈得到的带子面积为 $2\\pi\\rho\\,ds$。沿轮廓积起来，若还要上下端面就另加。",
        ],
        "线段 $y=rx/h$ 从 $x=0$ 到 $h$ 绕横轴转，$r,h>0$。半径是 $rx/h$，斜宽是 $\\sqrt{1+(r/h)^2}\\,dx$，累加得到圆锥侧面积 $\\pi r\\sqrt{h^2+r^2}$。",
        "若只用水平宽度 $dx$，会低估倾斜的带子。两条上下对称的母线还可能扫出同一层表面。"),
      chapterType("变力做功与动态重量",
        "弹簧越拉越费力，或提起水、链条、抓斗时，当前需要抬起的重量一直在变。", [
          "先选用已经走过的距离，或每一小层原来的位置，作为积分变量。",
          "对变化的拉力，算每小段的力乘位移。若按水层分，就算每层的重量乘它需要升高的距离。",
          "题给每秒的变化量时，先用路程除以速度换成时间。确认力用牛顿、距离用米，再把各小段加起来。",
        ],
        "抓斗每秒上升 3 米，污泥每秒漏掉 20 牛顿。提升 $x$ 米已经过了 $x/3$ 秒，重量就少了 $20x/3$ 牛顿。提到 30 米时，恰好少了 200 牛顿。",
        "牛顿已经是力的单位。若给的是千克才需要乘重力加速度换成重量。给了重度时也已经包含这一步。"),
      chapterType("静水压力与引力",
        "一类题问浸水板受多少推力，另一类问细杆各段对小球的引力合起来有多大。", [
          "静水题沿相同深度水平切，先算 $p=\\rho gh$，再乘窄条的面积 $w(h)\\,dh$。",
          "引力题先写小段的质量和到小球的距离，用距离平方算力的大小，再取所需方向上的分量。",
          "看有没有对称的两段。相反分量可以抵消，同向分量相加，最后分别积分。",
        ],
        "球离杆中点水平距离为 $a>0$，杆上小段离中点的高度为 $y$。斜边是 $\\sqrt{a^2+y^2}$，所以向中点方向的力要再乘 $a/\\sqrt{a^2+y^2}$。上下对称的两段只有竖直分量相消。",
        "压强是每平方米受多少力，乘面积才是压力。引力带方向，只有已经投到同一方向上的分量才能直接相加。"),
    ],
  },
};

function courseOnlySource(value) {
 return String(value||'').split(/[；;]|(?=【)/).filter(part=>/课件|\.ppt\b/i.test(part)&&!part.includes('教材')).join('；').trim();
}
function chapterReferenceMarkup(subject, topic) {
 if (subject === 'geometry') {
  return `${geometryFormulaMarkup(topic)}${geometryPointMarkup(topic)}
   <p class="chapter-trap"><strong>易错点</strong>　${courseText(topic.mistake.correct)}</p>`;
 }
 const items = topic.items.filter(([kind,title]) => ['eq','table'].includes(kind) ||
   (kind === 'p' && !/例题|自查|作业|掌握目标|作图结论|使用代表|这一节|思考题/.test(title)));
 return items.map(item => calculusReferenceItem(item, calculusTopicGuides[topic.id])).join('');
}

function problemTypeMarkup(type) {
 const route = type.route.map(step => `<li>${calculusText(step)}</li>`).join('');
 return `<section class="chapter-type">
   <h3>${calculusEscape(type.title)}</h3>
   <p><strong>怎么认出来</strong>　${calculusText(type.recognize)}</p>
   <h4>解题步骤</h4><ol class="step-list">${route}</ol>
   <div class="answer-box"><strong>小例子</strong><p>${calculusText(type.example)}</p></div>
   <p class="chapter-trap"><strong>易错点</strong>　${calculusText(type.warning)}</p>
  </section>`;
}

function chapterKnowledgeMarkup(subject, chapter) {
 const patterns = chapterPatterns[subject][chapter.id] || [];
 const destinations = prefix => chapter.lessons.map(item =>
   `<option value="${prefix}${item.id}">${calculusEscape(item.title)}</option>`
 ).join('');
 const knowledge = chapter.lessons.map(item => {
  const topic = subject === 'geometry' ? courseKnowledge[item.id] : item;
  const source = subject === 'geometry' ? topic.source : courseOnlySource(topic.source);
  return `<section class="chapter-knowledge-topic" data-summary-item="${item.id}" tabindex="-1">
   <h3>${calculusEscape(item.title)}</h3>
   ${foundationMore(item.id, true)}
   <section class="foundation-reference" data-summary-item="formula-${item.id}" tabindex="-1">
    <h4 class="reference-title">公式速查与使用条件</h4>
    ${chapterReferenceMarkup(subject, topic)}
    ${source ? `<p class="muted small">对应课件　${calculusEscape(source)}</p>` : ''}
   </section>
  </section>`;
 }).join('');
 return `<article class="lesson-card chapter-knowledge">
  <div class="chapter-practice-heading"><p>第 ${chapter.id} 章 · ${calculusEscape(chapter.title)}</p><h2>知识清单与题型总结</h2></div>
  <p>读定义时问“这个词指什么？”看性质时问“要满足哪些条件？”读推论时，试着用前两条自己算出结果。</p>
  <nav class="chapter-summary-links" aria-label="本章清单目录">
    <button data-summary-target="chapterKnowledgeList">知识清单</button>
    <select aria-label="跳到小节或公式">
      <option value="">小节与公式</option>
      <optgroup label="知识讲解">${destinations('')}</optgroup>
      <optgroup label="公式速查">${destinations('formula-')}</optgroup>
    </select>
    <button data-summary-target="chapterProblemTypes">题型总结</button>
  </nav>
  <section id="chapterKnowledgeList"><h2>一、知识清单</h2>${knowledge}</section>
  <section id="chapterProblemTypes"><h2>二、题型总结</h2>${patterns.map(problemTypeMarkup).join('')}</section>
  <div class="course-actions"><button data-chapter-previous>← 上一节</button><button data-chapter-next class="primary">进入本章习题课 →</button></div>
 </article>`;
}

function solutionSignTable([intervals, rows]) {
 // Put one interval on each row so the signs line up with the graph's behavior on narrow screens.
 const headers = [intervals[0], ...rows.map(row => row[0])];
 const values = intervals.slice(1).map((interval,i) => [interval, ...rows.map(row => row[i+1])]);
 return calculusItem(['table', '按区间核对导数符号', headers, values]);
}

function writtenQuestionCard(q,index,subject) {
 const calculus=subject==='calculus',key=calculus?q.code:String(q.number);
 const record=(calculus?calculusState.records:geometrySourceState.records)[key]||{};
 const source=courseOnlySource(q.source),solution=calculus?q.new:null;
 const title=calculus?q.title:q.topic,question=calculus?q.q:q.question;
 const method=calculus?solution?.method:q.method;
 const answer=calculus?solution?.answer:q.answer,warning=calculus?solution?.note:q.warning;
 const solutionSteps = solution
   ? solution.steps.map(calculusSolutionStep)
   : (calculus ? q.old_sol || [] : q.steps).map(calculusText);
 return `<section class="practice-card chapter-written" id="${calculus?'calc':'geo'}-${key}" data-written="${key}" data-subject="${subject}">
  <div class="practice-heading"><h3>${index+1}. ${calculusEscape(title)}</h3><span>${calculusEscape(q.level||'典型')} · ${calculus?'题 '+key:'原题 '+key}</span></div>
  ${exerciseHeading(index+1,calculusText(question))}${source?`<p class="muted small">课件出处：${calculusEscape(source)}</p>`:''}
  <label class="calc-answer-label">解题过程<textarea data-written-draft rows="4" placeholder="先写方法和条件，再写计算或证明。">${calculusEscape(record.draft||'')}</textarea></label>
  <details class="calc-solution">
    <summary>查看答案与完整解析</summary>
    ${method ? `<h4>从哪里入手</h4><p>${calculusText(method)}</p>` : ''}
    ${!calculus && q.figure && geometrySourceData.images[q.figure] ? geometryBlock(['fig', [q.figure, q.figureCaption || q.topic]]) : ''}
    <ol class="step-list">${solutionSteps.map(step => `<li>${step}</li>`).join('')}</ol>
    ${solution?.tab ? solutionSignTable(solution.tab) : ''}
    ${answer ? `<div class="answer-box"><strong>答案与结论</strong><p>${calculusText(answer)}</p></div>` : ''}
    ${warning ? `<div class="chapter-trap"><strong>再核对一下</strong><p>${calculusText(warning)}</p></div>` : ''}
  </details>
  ${calculus?'':`<label class="calc-answer-label">复盘一句话<textarea data-written-reflection rows="2">${calculusEscape(record.reflection||'')}</textarea></label>`}
  <div class="course-actions">${[['independent','独立完成'],['assisted','对照后理解'],['retry','需要重做']].map(([status,label])=>`<button data-written-status="${status}" aria-pressed="${record.status===status}">${record.status===status?'✓ ':''}${label}</button>`).join('')}</div><p data-written-feedback role="status" class="muted small"></p>
 </section>`;
}
function basicQuestionAnswer(q) {
 if (q.type === 'choice') return q.options[q.correct];
 if (q.answerText) return q.answerText;
 if (q.matrix) {
   const {rows, cols} = q.matrix;
   const lines = Array.from({length:rows}, (_, i) =>
     q.values.slice(i * cols, (i + 1) * cols).map(fmt).join(', '));
   return `[[${lines.join('],[')}]]`;
 }
 return q.labels.map((label,i) => `${label} = ${fmt(q.values[i])}`).join('，');
}
function basicQuestionCard(q,index) {
 const r=practiceRecord(q);
 const answer=basicQuestionAnswer(q);
 return `<section class="practice-card chapter-basic" id="basic-${q.id}" data-basic="${q.id}"><div class="practice-heading"><h3>${index+1}. ${courseText(q.tag)}</h3><span data-basic-score>${r.solved?'✓ 已答对':r.attempts?'待订正':'未作答'}</span></div><p class="practice-question">${courseText(q.q)}</p><form>
 ${q.type==='number'?(q.matrix?practiceMatrixInputs(q,r):`<div class="practice-inputs">${q.labels.map((label,i)=>`<label>${courseText(label)}<input data-answer="${i}" autocomplete="off" aria-label="${courseText(label)}" value="${calculusEscape(r.draft?.[i]||'')}" placeholder="如1/3、√5"><small data-field-feedback="${i}"></small></label>`).join('')}</div>`):`<div class="practice-options">${q.options.map((option,i)=>`<label><input type="radio" name="choice-${q.id}" value="${i}" ${String(r.draft?.[0])===String(i)?'checked':''}> <span>${courseText(option)}</span></label>`).join('')}</div>`}
 <div class="course-actions"><button type="button" data-basic-hint>给我提示</button><button class="primary" type="submit">提交答案</button></div></form><p data-basic-feedback role="status"></p><p data-basic-hint-area class="answer-box" hidden></p>
 <details class="calc-solution">
  <summary>查看答案与完整解析</summary>
  <ol class="step-list">${q.steps.map(step => `<li>${courseText(step)}</li>`).join('')}</ol>
  <div class="answer-box"><strong>答案</strong><p>${courseText(answer)}</p></div>
 </details></section>`;
}
function chapterPaperMarkup(subject,chapter) {
 if(subject==='calculus'){
  const questions=calculusData.questions.filter(q=>q.ch===Number(chapter.id));
  const sections={
   '6':[
    ['一、中值定理与证明',['6A','6B','6C','6U']],
    ['二、洛必达与泰勒公式',['6D','6E','6F','6V']],
    ['三、单调、凹凸、极值与最值',['6G','6H','6I','6J','6K','6S']],
    ['四、渐近线与函数描图',['6L','6N','6O','6P','6Q','6R']],
    ['五、曲率与方程根数',['6M','6T','6W']]
   ],
   '7':[
    ['一、平面面积与坐标选择',['7A','7B','7C','7D']],
    ['二、体积与综合建模',['7E','7F','7G','7P','7Q']],
    ['三、弧长与旋转曲面',['7H','7I','7J']],
    ['四、变力做功',['7K','7L','7M','7N','7O','7R']],
    ['五、水压力与引力',['7S','7T']]
   ]
  }[chapter.id];
  let index=0;
  const cards=sections?sections.map(([title,codes])=>`<h2 class="paper-section-title">${title}</h2>${codes.map(code=>writtenQuestionCard(questions.find(q=>q.code===code),index++,'calculus')).join('')}`).join(''):questions.map((q,i)=>writtenQuestionCard(q,i,'calculus')).join('');
  return `<p class="reading-note">本章共 ${questions.length} 题，整套按顺序列出。每题的草稿和掌握情况单独保存；证明、作图及建模题对照解析自评。</p>${cards}`;
 }
 const basics=chapter.lessons.flatMap(item=>practiceQuestions(item.id));
 const originals=geometrySourceData.questions.filter(q=>q.chapter===Number(chapter.id));
 return `<p class="reading-note">本章共 ${basics.length+originals.length} 题：${basics.length} 道基础练习、${originals.length} 道综合练习。全部按顺序列出，基础题可逐题核对答案。</p><h2 class="paper-section-title">一、基础练习</h2>${basics.map(basicQuestionCard).join('')}<h2 class="paper-section-title">二、综合练习</h2>${originals.map((q,i)=>writtenQuestionCard(q,basics.length+i,'geometry')).join('')}`;
}

const conceptsByExercise = new Map();
for (const lesson of Object.values(lessonFoundations)) {
 for (const concept of lesson.concepts) {
  for (const id of concept.practiceIds || []) conceptsByExercise.set(id, concept);
 }
}

function bindSolutionConcept(card) {
 const concept = conceptsByExercise.get(card.id);
 if (!concept) return;
 const solution = card.querySelector('.calc-solution');
 // Render the review together with the answer, after the worked steps.
 solution.addEventListener('toggle', () => {
  solution.insertAdjacentHTML('beforeend', `<section class="solution-concept">
    <h4>回顾概念　${calculusText(concept.title)}</h4>${conceptTerms(concept)}
  </section>`);
 }, {once:true});
}

function bindChapterPaper(subject,chapter,root) {
 // One keyboard is attached on first focus for each card, not during full-paper rendering.
 const mathOnFocus=(container,fields)=>container.addEventListener('focusin',()=>attachMathPad(container,fields),{once:true});
 root.querySelectorAll('[data-written]').forEach(card=>{
  bindSolutionConcept(card);
  const key=card.dataset.written,records=subject==='calculus'?calculusState.records:geometrySourceState.records;
  const record=()=>records[key]||=(subject==='calculus'?{}:{});
  const save=()=>subject==='calculus'?saveCalculus():saveGeometrySource();
  const feedback=card.querySelector('[data-written-feedback]');
  const field=card.querySelector('[data-written-draft]');
  mathOnFocus(field.parentElement,[field]);
  field.oninput=()=>{record().draft=field.value;save();feedback.textContent='本题草稿已保存'};
  const reflection=card.querySelector('[data-written-reflection]');
  if(reflection)reflection.oninput=()=>{record().reflection=reflection.value;save();feedback.textContent='复盘已保存'};
  card.querySelectorAll('[data-written-status]').forEach(button=>button.onclick=()=>{
   record().status=button.dataset.writtenStatus;save();
   card.querySelectorAll('[data-written-status]').forEach(item=>{const on=item===button;item.setAttribute('aria-pressed',String(on));item.textContent=(on?'✓ ':'')+({independent:'独立完成',assisted:'对照后理解',retry:'需要重做'}[item.dataset.writtenStatus])});
   feedback.textContent='本题学习状态已保存';
  });
 });
 if(subject!=='geometry')return;
 const questions=new Map(chapter.lessons.flatMap(item=>practiceQuestions(item.id)).map(q=>[q.id,q]));
 root.querySelectorAll('[data-basic]').forEach(card=>{
  bindSolutionConcept(card);
  const q=questions.get(card.dataset.basic),form=card.querySelector('form');
  const rec=()=>courseState.practice.records[q.id]||={attempts:0,solved:false,firstCorrect:false,draft:[]};
  const inputs=[...card.querySelectorAll('[data-answer]')],feedback=card.querySelector('[data-basic-feedback]');
  const store=()=>{rec().draft=q.type==='number'?inputs.map(input=>input.value):[card.querySelector('input[type=radio]:checked')?.value??''];saveCourse()};
  if(inputs.length)mathOnFocus(card.querySelector('.practice-inputs,.practice-matrix-wrap'),inputs);
  form.oninput=store;form.onchange=store;
  if(q.matrix) inputs.forEach((input,i)=>{
   input.addEventListener('keydown',event=>{
    const offsets={ArrowUp:-q.matrix.cols,ArrowDown:q.matrix.cols};
    const next=i+offsets[event.key];
    if(Number.isInteger(next)&&inputs[next]){event.preventDefault();inputs[next].focus();inputs[next].select()}
   });
   input.addEventListener('paste',event=>{
    const text=event.clipboardData.getData('text').trim();if(!/[\n\t,，;；\[\]]/.test(text))return;
    let rows;try{if(text.startsWith('[['))rows=JSON.parse(text)}catch{}
    if(!rows)rows=text.replace(/^\[|\]$/g,'').split(/\r?\n|[;；]/).filter(s=>s.trim()).map(row=>row.trim().split(/[\t,，]+|\s+/).filter(Boolean));
    event.preventDefault();
    if(rows.length!==q.matrix.rows||rows.some(row=>!Array.isArray(row)||row.length!==q.matrix.cols)){feedback.textContent=`请粘贴${q.matrix.rows}行${q.matrix.cols}列的矩阵。`;return}
    rows.flat().forEach((value,j)=>inputs[j].value=String(value));store();feedback.textContent='矩阵已填入，可检查后提交。';
   });
  });
  form.onsubmit=event=>{
   event.preventDefault();store();let correct;
   try{
    if(q.type==='number'){
     const values=inputs.map(input=>practiceNumber(input.value));
     const good=values.map((value,i)=>Math.abs(value-q.values[i])<=Math.max(1,Math.abs(q.values[i]))*1e-5);
     inputs.forEach((input,i)=>{input.setAttribute('aria-invalid',String(!good[i]));card.querySelector(`[data-field-feedback="${i}"]`).textContent=good[i]?'✓ 正确':'请检查这一项'});
     correct=good.every(Boolean);
    }else{
     const selected=card.querySelector('input[type=radio]:checked');if(!selected)throw Error('请先选择一个答案');
     correct=Number(selected.value)===q.correct;
    }
   }catch(error){feedback.textContent=error.message;return}
   const r=rec();r.attempts++;if(r.attempts===1&&correct&&!r.assisted)r.firstCorrect=true;r.solved=correct;saveCourse();
   card.querySelector('[data-basic-score]').textContent=correct?'✓ 已答对':'待订正';
   feedback.textContent=correct?`✓ ${r.assisted?'辅助完成':'回答正确'}，本题已保存。`:'答案已保存，请修改标出的项目后再提交。';
  };
  card.querySelector('[data-basic-hint]').onclick=()=>{rec().assisted=true;saveCourse();const hint=card.querySelector('[data-basic-hint-area]');hint.hidden=false;hint.textContent='提示：'+q.steps[0]};
  card.querySelector('details').addEventListener('toggle',event=>{if(event.target.open){rec().assisted=true;saveCourse()}});
 });
}
