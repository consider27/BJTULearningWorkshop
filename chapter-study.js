'use strict';

// Chapter summaries and complete papers share the existing lesson/question records.
const chapterType = (title, recognize, route, example, warning) => ({title,recognize,route,example,warning});
const chapterPatterns = {
 geometry: {
  '1': [
   chapterType('矩阵运算与乘积次序','给出几个矩阵，求乘积、转置或含未知矩阵的等式。',['先检查矩阵尺寸及结果尺寸。','矩阵乘法按行乘列；移项后按正确的一侧乘逆矩阵。','用乘回原等式核对。'],'AX=B 且 A 可逆时，X=A⁻¹B；XA=B 时，X=BA⁻¹。','AB=0 不能推出 A=0 或 B=0；一般也不能交换乘积次序。'),
   chapterType('消元求解与参数讨论','方程组要求通解，或系数中含参数。',['对整个增广矩阵做行变换。','遇到含参数的主元，先分零与非零两种情况。','比较系数矩阵和增广矩阵的秩，再用自由变量写通解。'],'n个未知数且 r(A)=r(A|b)=r<n 时，有 n−r 个自由变量。','不能在未分类前除以可能为0的参数；列变换会改变原未知数含义。'),
   chapterType('求逆与可逆性','求 A⁻¹、证明可逆、解 AXB=C。',['检查方阵条件。','将(A|I)作行变换得到(I|A⁻¹)，或用适合的可逆性判据。','矩阵方程按左右位置分别消去因子。'],'若A、B均可逆，则 AXB=C 的解为 X=A⁻¹CB⁻¹。','逆乘积必须反序；左侧消元不能化成I时，逆矩阵不存在。'),
   chapterType('分块计算','矩阵有零块、对角块或重复结构。',['选择尺寸相容的分块。','按块行乘块列，并保留块内矩阵的次序。','转置时同时交换块位置和转置块内部。'],'diag(A,B) 可逆当且仅当 A、B 都可逆。','把块当成数不意味着块乘法可交换。')
  ],
  '2': [
   chapterType('行列式选法','求数值或含参数的行列式。',['零多时沿该行或列展开。','结构一般时先用倍加制造零或化三角。','记录交换行的次数和倍乘因子，再乘对角元素。'],'只做倍加和s次换行得到U，则 det A=(−1)ˢ∏uᵢᵢ。','四阶及以上不能用三阶对角线法；整矩阵乘k使n阶行列式乘kⁿ。'),
   chapterType('代数余子式与伴随矩阵','求某行余子式的线性组合，或出现 A*。',['区分余子式与代数余子式的符号。','同一行元素乘同一行代数余子式求和等于行列式。','不同一行时考虑把该行替换后展开，或使用 AA*=det(A)I。'],'对n阶可逆矩阵，A*=det(A)A⁻¹。','伴随矩阵还需要转置；不能把余子式矩阵直接当作伴随矩阵。'),
   chapterType('克拉默法则与奇异情形','n个方程n个未知数，要求用行列式求解。',['先算D=det A。','D≠0时将对应列替换为常数列，求xⱼ=Dⱼ/D。','D=0时转为比较秩，分无解和无穷多解。'],'D=0并不能单独判定方程无解。','替换的是列；分母为0时不得继续使用比值公式。'),
   chapterType('矩阵的秩与参数取值','求秩、满秩条件或指定秩对应的参数。',['先消元得到候选主元。','按参数是否让主元为0分类。','必要时用非零r阶子式和所有更高阶子式为0核对。'],'方阵det A≠0时满秩；det A=0时只知不满秩，还需继续求秩。','不能把非零行数当作原矩阵的秩，必须先化为阶梯形。')
  ],
  '3': [
   chapterType('向量夹角、面积与体积','题目问夹角、投影、平行四边形面积或混合积。',['夹角与投影优先选内积。','面积或法向量选外积。','体积或共面性选混合积，并区分符号与大小。'],'三向量张成的平行六面体体积为 |a·(b×c)|。','外积不是标量；体积需取绝对值；求夹角前检查向量非零。'),
   chapterType('建立直线与平面方程','已知点、方向、平行或垂直关系。',['平面先找法向量，直线先找方向向量。','用已知点固定位置。','代入所有给定点及方向关系核对。'],'过P₀、法向量n的平面为 n·(r−r₀)=0。','平面的法向量与直线方向向量不是同一概念。'),
   chapterType('距离与夹角','点到平面、两线位置或线面夹角。',['画出待求量对应的垂直方向。','点面距离用法向投影，线面角用方向与法向的余角。','先判断相交、平行或异面，再选公式。'],'点到Ax+By+Cz+D=0的距离为 |Ax₀+By₀+Cz₀+D|/√(A²+B²+C²)。','距离分子取绝对值；线面角的正弦对应方向向量与法向量内积。'),
   chapterType('投影与交线','求空间曲线的投影或两平面的交线。',['把两个方程联立或消去投影方向变量。','投影到哪个坐标平面，就补写该平面的方程。','检查消元是否引入额外分支或遗漏范围。'],'投影到xy平面，最后应同时说明 z=0。','只给一个消元方程可能描述柱面，尚未确定平面内的投影曲线。')
  ],
  '4': [
   chapterType('线性表示与相关性','判断一个向量能否由一组向量表示。',['把待表示向量放在等式右端，原向量按列组成A。','求解Ax=b或齐次方程Ax=0。','由解的存在性和唯一性解释表示与相关性。'],'齐次方程只有零解 ⇔ 列向量线性无关。','向量个数大于空间维数一定相关；个数不超过维数仍需判断。'),
   chapterType('最大无关组、基与维数','要求从给定向量中取基并表示其余向量。',['以给定向量为列组成矩阵并行化简。','确定主元列编号。','回到原矩阵取对应列，求其余列的线性表示。'],'主元列有r列，向量组的秩和所张成空间维数都是r。','最大无关组取原向量，不能取化简后已改变的列向量。'),
   chapterType('齐次与非齐次通解','要求基础解系或全体解。',['齐次系统确定自由变量并逐一赋单位值。','非齐次系统先判断相容并求一个特解。','用“特解+齐次通解”表达全部解。'],'Ax=b相容时，x=xₚ+c₁η₁+⋯+cₙ₋ᵣηₙ₋ᵣ。','非齐次解集一般不是子空间；不能把两个非齐次解相加仍当成解。'),
   chapterType('秩与解空间的证明','出现AB=0、秩不等式或解集包含关系。',['把矩阵列解释为向量或线性映射。','将等式翻译为列空间落在零空间内。','使用维数比较和秩零度关系。'],'AB=0 时，B的列都属于A的零空间，可得 r(B)≤n−r(A)。','n是A的列数，也是B的行数，先核对矩阵尺寸。')
  ],
  '5': [
   chapterType('特征值与特征空间','给出A，求λ与对应特征向量。',['解det(λI−A)=0。','对每个λ解(A−λI)x=0。','写出非零解构成的特征向量，并用Ax=λx核对。'],'零向量不属于任何特征值对应的特征向量。','代数重数不等于特征空间维数，重根时尤其要解方程。'),
   chapterType('相似对角化与矩阵幂','要求P⁻¹AP=Λ，或高次幂Aⁿ。',['统计线性无关特征向量是否达到n个。','把它们按列排成P，把对应特征值按同样顺序排入Λ。','用A=PΛP⁻¹或Aⁿ=PΛⁿP⁻¹。'],'n个互异特征值保证可对角化，但不是可对角化的必要条件。','不能仅因特征多项式有n个计重根就宣称可对角化。'),
   chapterType('施密特正交化','把一组无关向量改为正交或标准正交组。',['从第二个向量开始减去在已得到方向上的投影。','正交化完成后，再把每个向量除以自身长度。','检查内积为0和长度为1。'],'β₂=α₂−(α₂·β₁)/(β₁·β₁)β₁。','每次投影到已经正交化的向量；不能漏掉分母的平方长度。'),
   chapterType('实对称矩阵的正交对角化','A=Aᵀ，要求正交变换或QᵀAQ=Λ。',['分别求各特征空间。','不同特征值的向量自动正交；同一重根空间内做正交化。','单位化并按列组成Q，验证QᵀQ=I。'],'实对称矩阵总能选取一组标准正交特征向量。','普通对角化矩阵P未必正交；只有Q正交时才能用Qᵀ代替逆矩阵。')
  ],
  '6': [
   chapterType('二次型化标准形','出现交叉项，要求通过线性变换消去。',['写出对称矩阵A，交叉项系数平均放到两个对称位置。','按要求选择配方法或正交对角化。','写清x=Cy及变换后矩阵CᵀAC。'],'2bxy 对应矩阵的两个非对角元素都为b。','二次型变换是合同变换；相似矩阵与合同矩阵不能混用。'),
   chapterType('正定性与含参数范围','问二次型恒正，或矩阵在何参数下正定。',['确认对称矩阵及实数范围。','用所有顺序主子式大于0，或全部特征值大于0。','求各个条件的交集并检查边界。'],'二阶对称矩阵正定当且仅当 a₁₁>0 且det A>0。','只看行列式为正不够；半正定不能简单改成所有顺序主子式非负。'),
   chapterType('惯性指数与规范形','问正负平方项个数，或可否通过可逆变换互化。',['先化为对角形。','数出正、负、零项个数。','非零系数缩放为±1，使用惯性定律比较。'],'实二次型在可逆合同变换下正、负惯性指数不变。','合同保持惯性指数，并不要求每个特征值的数值保持不变。'),
   chapterType('曲面识别与截痕','给出二次曲面方程或旋转生成关系。',['移项配方，先识别中心、轴向和符号。','固定一个坐标看平面截痕。','用是否有界、截痕类型及空截面区间确定曲面。'],'x²+y²−z²=1 为单叶双曲面，z=0截面是圆。','只凭“有负号”不能分单叶、双叶；右端常数和负号所在轴都要检查。')
  ]
 },
 calculus: {
  '1': [
   chapterType('定义域与复合函数','式子含分母、根号、对数或复合输入。',['逐条写出分母不为0、偶次根号内非负、对数真数为正等条件。','取全部条件的交集。','复合函数还要使内层输出落在外层定义域。'],'√(x−1)/(x−2) 的定义域为 [1,2)∪(2,+∞)。','化简后的式子不能擅自补回原来无定义的点。'),
   chapterType('奇偶、单调与反函数','问函数性质或求反函数。',['先检查定义域是否满足相应对称或区间要求。','判断一一对应，必要时限制定义域。','交换输入输出后解出新函数并交换定义域、值域。'],'x²在非负半轴的反函数是√x。','全实数上的x²没有单值反函数。'),
   chapterType('极坐标互化与图形','给定r与θ的关系，要求识别曲线。',['使用x=r cosθ、y=r sinθ、r²=x²+y²。','化简后检查符号和参数范围。','核对是否重复描绘曲线。'],'r=2cosθ 可化为 (x−1)²+y²=1。','平方或乘r的步骤可能引入原方程不包含的点。')
  ],
  '2': [
   chapterType('极限计算的路线选择','代入后得到0/0、无穷差或乘积。',['先确定趋近方向和未定式。','优先约分、有理化、提取最高阶或使用基本极限。','对和差消项保留必要阶数；能夹逼时给出上下界。'],'sin x/x→1只在x→0时可用。','等价无穷小用于乘积或商的因子更直接，相减时不能随意替换。'),
   chapterType('数列极限与存在性','递推数列或式子难以直接求极限。',['先证明单调与有界，或构造夹逼。','确认极限存在后再在递推式中取极限。','检查代数方程的解是否满足原数列范围。'],'先求出候选L并不能证明原数列收敛到L。','把“若极限存在”算出的值当作存在性证明。'),
   chapterType('连续、间断与参数','分段函数在连接点需要连续。',['分别求左、右极限。','两侧相等才有双侧极限，再与函数值比较。','据此求参数并判断可去、跳跃或无穷等间断。'],'连续要求左极限=右极限=该点函数值。','分段点的函数值不能代替左右极限。'),
   chapterType('零点与闭区间性质','证明某根或最值存在。',['核对闭区间连续。','零点问题寻找异号端点；最值问题使用闭区间最值定理。','明确结论是存在，不自动说明唯一或位置。'],'f(a)f(b)<0可保证(a,b)至少有一根。','同号端点不说明区间内没有根。')
  ],
  '3': [
   chapterType('分段点可导与导数定义','分段点、绝对值或指定点的导数。',['先检查该点连续。','从定义计算左右差商。','左右导数相等且有限时才可导。'],'|x|在0连续，但左导数−1、右导数1，所以不可导。','把分段表达式分别求导后直接代点，可能遗漏原函数值的作用。'),
   chapterType('复合求导与高阶导数','多层复合、乘积、指数与对数。',['从外层到内层写清链式法则。','乘积求导每项都保留。','高阶导数先找规律，必要时用莱布尼茨公式。'],'(sin(x²))′=2x cos(x²)。','每一层都要乘内层导数；不能把乘积的导数写成导数的乘积。'),
   chapterType('隐函数与参数方程','y不能显式解出，或x、y都由参数给定。',['隐函数中把y看作x的函数。','参数一阶导数用y′(t)/x′(t)，先检查分母。','二阶导数需再对t求导并除以x′(t)。'],'d²y/dx²=[d/dt(dy/dx)]/(dx/dt)。','不能用y″(t)/x″(t)代替二阶导数。'),
   chapterType('相关变化率与微分近似','几何量随时间变，或估计小变化。',['先写各量的约束关系。','对时间求导，再代入指定时刻的数据。','近似量用dy=f′(x)dx，并说明是近似。'],'圆面积S=πr²，故dS/dt=2πr·dr/dt。','先把正在变化的量代成常数，会让它的导数错误地消失。')
  ],
  '4': [
   chapterType('积分上限函数与求导','积分边界含变量。',['确定被积函数是否还显含外部变量。','单纯变上限时用微积分基本定理，再乘上限导数。','双变限分别计算上限项减下限项。'],'F(x)=∫₀ˣ²t dt，则F′(x)=2x³。','漏乘上限导数，或把积分中的哑变量当作外部变量。'),
   chapterType('换元积分','复合结构中出现内层导数。',['选换元，连同微分一起替换。','定积分同步变换上下限。','若换回原变量，则用原上下限代入。'],'∫₀²2xeˣ² dx=e⁴−1。','新变量不能搭配旧上下限。'),
   chapterType('分部积分与有理函数','多项式乘指数、三角、对数，或有理分式。',['分部积分优先让求导后更简单的项作u。','有理分式先判断是否需要长除法。','分解为部分分式，逐项积分。'],'∫xeˣdx=(x−1)eˣ+C。','不定积分要加常数；分部积分后的剩余积分还必须完成。'),
   chapterType('反常积分','区间无界或被积函数在某点无界。',['先标出每个异常端点或内部瑕点。','分别定义截断积分的极限。','各段均收敛才称原积分收敛。'],'∫₁∞x⁻ᵖdx 在p>1时收敛；∫₀¹x⁻ᵖdx 在p<1时收敛。','不能把正负无穷在两端或瑕点两侧直接抵消。')
  ],
  '5': [
   chapterType('一阶方程识别','方程含y与y′，要求通解或初值解。',['先判断可分离变量、齐次型或一阶线性。','分离变量前检查被除去因子为0的常数解。','积分后用初值确定常数并核对定义区间。'],'y′+p(x)y=q(x) 可用积分因子e^(∫p dx)。','约去y或其他函数可能漏掉特殊解。'),
   chapterType('高阶降阶','方程缺y或缺自变量。',['缺y时令p=y′。','缺x时可令p=p(y)，将y″写成p dp/dy。','解出p后再恢复y。'],'y″=2可先得到y′=2x+C₁，再积分。','每次积分产生新的常数；不能只保留一个。'),
   chapterType('常系数齐次方程','系数为常数且右端为0。',['列特征方程。','按实根、重根、共轭复根分类。','写出足够多的独立解，再代初值。'],'二重根r对应eʳˣ和xeʳˣ。','把同一个指数函数重复写两次不能形成两个独立解。'),
   chapterType('非齐次方程与共振','右端为指数、多项式或三角组合。',['先求齐次通解。','按右端结构试特解；与齐次解重合时乘足够次x。','通解=齐次通解+一个特解。'],'右端eʳˣ且r为特征方程重数m的根时，试解需补乘xᵐ。','只找到一个特解不等于完整通解。')
  ],
  '6': [
   chapterType('利用洛必达法则求极限','0/0、∞/∞，或需转成商的其他未定式。',['代入判型，核对邻域可导及分母导数非零。','乘积改商、无穷差先化简、幂指式先取对数。','分子分母分别求导；每次重复前重新检查。'],String.raw`$\lim_{x\to0}(1+x)^{1/x}=e$：先求 $\ln(1+x)/x\to1$，再还原指数。`,'导数比不存在不说明原极限不存在；不要对整个商求导。'),
   chapterType('利用泰勒公式求极限与估值','低阶项明显相消，或需要可控制的近似。',['选展开点，预测首个非零项的阶。','代入常用展开并按实际幂次合并。','极限用皮亚诺余项；误差用拉格朗日余项估计。'],String.raw`$\ln(1+x)-x+x^2/2=x^3/3+o(x^3)$。`,'不能把两个o(xⁿ)直接相消；误差估计需要给导数上界。'),
   chapterType('微分中值定理的证明题','结论要求某个中值点满足导数等式。',['将目标移到一边，识别差、乘积或商的导数。','构造辅助函数并验证闭区间连续、开区间可导。','寻找等高端点，或对两个函数一起使用柯西定理。','需要不同中值点时，选不相交的子区间。'],String.raw`目标 $f'(\xi)=f(\xi)$ 可尝试 $F(x)=e^{-x}f(x)$，但仍要证明端点等高。`,'把两次定理得到的中值点擅自当成同一个点。'),
   chapterType('单调、凹凸与拐点','求函数区间性质，或由导数图像判断原函数。',['先分清定义域的各个区间。','一阶导数符号判升降，二阶导数符号判凹凸。','候选拐点须原函数连续且两侧凹凸改变。'],String.raw`$x^4$ 在0二阶导数为0却无拐点；$x^3$ 在0两侧变号，有拐点。`,'不可把无定义点称为拐点；本页沿用课件的凹凸术语，并同时写导数符号。'),
   chapterType('函数极值与最值应用','驻点、闭区间最值，或带约束的优化。',['先写目标函数及可行范围。','列出驻点、不可导点、端点。','用导数变号判断极值，再比较全范围候选值。','参数题关注候选点进出区间的临界情况。'],'公寓租金题的净收入为 P(n)=43560−40(n−17)²，最优租金1400元。','唯一驻点未必是最值；实际问题还要考虑整数限制和可行性。'),
   chapterType('渐近线与完整描图','求渐近线条数或讨论整体图形。',['有限边界分别求左右极限。','在正、负无穷分别计算水平或斜渐近线。','把定义域、截距、导数符号表与渐近线放到同一图中。'],String.raw`$f(x)=x+1/x$ 有 $x=0$ 和 $y=x$ 两条渐近线。`,'分母为0只是候选；图像可以穿过渐近线。'),
   chapterType('曲率与曲率圆','要求弯曲程度、曲率半径或局部圆近似。',['根据曲线表示选择直角坐标或参数公式。','求导后代入绝对值曲率公式。','K>0时取R=1/K，沿法线朝凹侧找圆心。'],String.raw`$y=x^2$ 在原点 $K=2,R=1/2$，曲率圆为 $x^2+(y-1/2)^2=1/4$。`,'曲率不是二阶导数的绝对值；K=0时不存在有限半径的曲率圆。'),
   chapterType('方程根的存在性与个数','证明恰有几个根，或随参数讨论根数。',['用连续性和异号端点给出至少几个根。','用严格单调或多次罗尔定理给出至多几个根。','把上下界合并；参数题再比较极值与横轴的关系。'],String.raw`$F(x)=x+e^x$ 在 $(-1,0)$ 有根，且 $F'(x)>0$，故恰有一个实根。`,'只画草图或只证单调，均不能独立证明根存在。')
  ],
  '7': [
   chapterType('直角坐标面积与切线围域','由几条曲线围成平面区域。',['先求交点；含切线时先求切点和切线方程。','比较竖条和横条所需分段数。','写上减下或右减左，再分段积分。'],String.raw`$y=x^2$ 与 $y=2x$ 的面积为 $\int_0^2(2x-x^2)dx=4/3$。`,'几何面积非负；不能让跨越横轴的正负部分互相抵消。'),
   chapterType('参数与极坐标面积','给出参数曲线、扇形区域或两曲线公共部分。',['参数式先代入y dx并检查方向。','极坐标先确定区域被扫过一次的角度范围。','公共区域选较小外半径；环形区域作平方差，交换边界处拆段。'],String.raw`心形线 $r=a(1+\cos\theta)$ 的面积为 $\frac12\int_0^{2\pi}a^2(1+\cos\theta)^2d\theta=3\pi a^2/2$。`,'参数区间与实际覆盖次数必须同时检查。'),
   chapterType('已知截面与圆盘、圆环体积','立体可沿一个方向切片，或区域绕轴旋转。',['先画切片，确定截面的真实形状。','从旋转轴量外、内半径，使用π(R²−r²)。','一般截面直接求A(x)；最后积分A(x)dx。'],String.raw`球体截面为 $A(x)=\pi(a^2-x^2)$，积分得 $4\pi a^3/3$。`,'区域穿过旋转轴时应看旋转后的并集，不能机械相减或重复叠加。'),
   chapterType('柱壳法与非坐标轴旋转','垂直切片需复杂反解，而平行切条更简便。',['取与旋转轴平行的条带。','求轴距ρ、条带高h和厚度。','使用dV=2πρh dρ；如轴两侧有重叠先合并。'],String.raw`$x^2\le y\le x$ 绕y轴旋转，$V=2\pi\int_0^1x(x-x^2)dx=\pi/6$。`,'柱壳半径不是曲线函数值的固定称呼，而是条带到轴的距离。'),
   chapterType('曲线弧长','求直角坐标、参数或极坐标曲线的长度。',['先识别曲线表示及一次走弧的参数范围。','计算ds并化简根号，保留绝对值到判断符号后。','利用对称性时确认各段不重叠。'],String.raw`星形线 $x=a\cos^3t,y=a\sin^3t$ 第一象限弧长 $3a/2$，全长 $6a$。`,'连续未必可求长；参数重复走过的弧会被重复计长。'),
   chapterType('旋转体侧面积','旋转的是一条曲线，要求形成曲面的面积。',['先写弧长微元ds。','从旋转轴量轴距ρ。','积分2πρ ds，若求总表面积，再单独加端面。'],String.raw`线段 $y=rx/h$ 绕x轴旋转，侧面积为 $\pi r\sqrt{h^2+r^2}$。`,'不能把ds直接换成dx；对称的上下母线可能生成同一曲面。'),
   chapterType('变力做功与动态重量','弹簧、链条、抽水或提升中发生泄漏。',['选位移或原位置为积分变量。','写每一段的重量与移动距离，或当前总拉力。','泄漏给的是每秒变化量时先换成每米变化量。','对所有段积分，并核对牛顿与质量的区别。'],'提升速度3米/秒、漏重20牛顿/秒，则每提升x米，重量减少20x/3牛顿。','已给重力或重度时不要再乘g。'),
   chapterType('静水压力与引力','压强随深度变，或分布质量的受力方向不同。',['水压力取等深水平条，写ρg·深度·条面积。','引力先求质量微元和距离，再投影到统一方向。','利用对称性消去相反分量，最后积分。'],String.raw`水压力 $F=\rho g\int h w(h)dh$；细杆引力分量含投影因子 $a/\sqrt{a^2+y^2}$。`,'压强与压力不同；不同方向的引力大小不能直接相加。')
  ]
 }
};

function courseOnlySource(value) {
 return String(value||'').split(/[；;]|(?=【)/).filter(part=>/课件|\.ppt\b/i.test(part)&&!part.includes('教材')).join('；').trim();
}
function chapterKnowledgeMarkup(subject, chapter) {
 const patterns=chapterPatterns[subject][chapter.id]||[];
 let knowledge;
 if(subject==='geometry'){
  knowledge=chapter.lessons.map(item=>{
   const k=courseKnowledge[item.id];
   return `<section class="chapter-knowledge-topic"><h3>${courseText(k.title)}</h3><p class="muted small">对应课件：${courseText(k.source)}</p>${k.points.map(([title,text])=>`<h4>${courseText(title)}</h4><p>${courseText(text)}</p>`).join('')}<div class="knowledge-formulas">${k.rules.map(rule=>`<div class="formula">${courseText(rule)}</div>`).join('')}</div><p class="chapter-trap"><strong>易错点：</strong>${courseText(k.mistake.correct)}</p></section>`;
  }).join('');
 }else{
  knowledge=chapter.lessons.map(topic=>{
   const source=courseOnlySource(topic.source);
   const items=topic.items.filter(item=>['eq','table'].includes(item[0])||(item[0]==='p'&&!/例题|自查|作业|掌握目标|作图结论|使用代表|这一节|思考题/.test(item[1])));
   return `<section class="chapter-knowledge-topic"><h3>${calculusEscape(topic.title)}</h3>${source?`<p class="muted small">对应课件：${calculusEscape(source)}</p>`:''}${items.map(calculusItem).join('')}</section>`;
  }).join('');
 }
 return `<article class="lesson-card chapter-knowledge">
  <div class="chapter-practice-heading"><p>第 ${chapter.id} 章 · ${calculusEscape(chapter.title)}</p><h2>知识清单与题型总结</h2></div>
  <p>先核对定义、公式和使用条件，再按题目特征选择方法。题型总结中的例子用于快速识别；完整练习在下一页。</p>
  <nav class="chapter-summary-links" aria-label="本章清单目录"><button data-summary-target="chapterKnowledgeList">知识清单</button><button data-summary-target="chapterProblemTypes">题型总结</button></nav>
  <section id="chapterKnowledgeList"><h2>一、知识清单</h2>${knowledge}</section>
  <section id="chapterProblemTypes"><h2>二、题型总结</h2>${patterns.map((type,i)=>`<section class="chapter-type"><div class="eyebrow">题型 ${String(i+1).padStart(2,'0')}</div><h3>${calculusEscape(type.title)}</h3><p><strong>识别特征：</strong>${calculusText(type.recognize)}</p><h4>解题步骤</h4><ol class="step-list">${type.route.map(s=>`<li>${calculusText(s)}</li>`).join('')}</ol><div class="answer-box"><strong>小例子</strong><p>${calculusText(type.example)}</p></div><p class="chapter-trap"><strong>易错点：</strong>${calculusText(type.warning)}</p></section>`).join('')}</section>
  <div class="course-actions"><button data-chapter-previous>← 上一节</button><button data-chapter-next class="primary">进入本章习题课 →</button></div>
 </article>`;
}

function writtenQuestionCard(q,index,subject) {
 const calculus=subject==='calculus',key=calculus?q.code:String(q.number);
 const record=(calculus?calculusState.records:geometrySourceState.records)[key]||{};
 const source=courseOnlySource(q.source),solution=calculus?q.new:null;
 const title=calculus?q.title:q.topic,question=calculus?q.q:q.question;
 const method=calculus?solution?.method:q.method;
 const answer=calculus?solution?.answer:q.answer,warning=calculus?solution?.note:q.warning;
 const solutionSteps=calculus?(solution?solution.steps.map(([text,formula])=>`${calculusText(text)}<div class="calc-equation">${calculusText('$'+formula+'$')}</div>`):(q.old_sol||[]).map(calculusText)):q.steps.map(calculusText);
 return `<section class="practice-card chapter-written" id="${calculus?'calc':'geo'}-${key}" data-written="${key}" data-subject="${subject}">
  <div class="practice-heading"><h3>${index+1}. ${calculusEscape(title)}</h3><span>${calculusEscape(q.level||'典型')} · ${calculus?'题 '+key:'原题 '+key}</span></div>
  ${exerciseHeading(index+1,calculusText(question))}${source?`<p class="muted small">课件出处：${calculusEscape(source)}</p>`:''}
  <label class="calc-answer-label">解题过程<textarea data-written-draft rows="4" placeholder="先写方法和条件，再写计算或证明。">${calculusEscape(record.draft||'')}</textarea></label>
  <details class="calc-solution"><summary>查看答案与完整解析</summary>${method?`<p><strong>选法：</strong>${calculusText(method)}</p>`:''}<ol class="step-list">${solutionSteps.map(s=>`<li>${s}</li>`).join('')}</ol>${answer?`<div class="answer-box"><strong>答案与结论</strong><p>${calculusText(answer)}</p></div>`:''}${warning?`<p class="chapter-trap"><strong>易错点：</strong>${calculusText(warning)}</p>`:''}</details>
  ${calculus?'':`<label class="calc-answer-label">复盘一句话<textarea data-written-reflection rows="2">${calculusEscape(record.reflection||'')}</textarea></label>`}
  <div class="course-actions">${[['independent','独立完成'],['assisted','对照后理解'],['retry','需要重做']].map(([status,label])=>`<button data-written-status="${status}" aria-pressed="${record.status===status}">${record.status===status?'✓ ':''}${label}</button>`).join('')}</div><p data-written-feedback role="status" class="muted small"></p>
 </section>`;
}
function basicQuestionCard(q,index) {
 const r=practiceRecord(q);
 const answer=q.type==='number'?q.labels.map((label,i)=>`${label}=${fmt(q.values[i])}`).join('；'):q.options[q.correct];
 return `<section class="practice-card chapter-basic" id="basic-${q.id}" data-basic="${q.id}"><div class="practice-heading"><h3>${index+1}. ${courseText(q.tag)}</h3><span data-basic-score>${r.solved?'✓ 已答对':r.attempts?'待订正':'未作答'}</span></div><p class="practice-question">${courseText(q.q)}</p><form>
 ${q.type==='number'?(q.matrix?practiceMatrixInputs(q,r):`<div class="practice-inputs">${q.labels.map((label,i)=>`<label>${courseText(label)}<input data-answer="${i}" autocomplete="off" aria-label="${courseText(label)}" value="${calculusEscape(r.draft?.[i]||'')}" placeholder="如1/3、√5"><small data-field-feedback="${i}"></small></label>`).join('')}</div>`):`<div class="practice-options">${q.options.map((option,i)=>`<label><input type="radio" name="choice-${q.id}" value="${i}" ${String(r.draft?.[0])===String(i)?'checked':''}> <span>${courseText(option)}</span></label>`).join('')}</div>`}
 <div class="course-actions"><button type="button" data-basic-hint>给我提示</button><button class="primary" type="submit">提交答案</button></div></form><p data-basic-feedback role="status"></p><p data-basic-hint-area class="answer-box" hidden></p>
 <details><summary>查看答案与完整解析</summary><div class="answer-box"><strong>答案：</strong>${courseText(answer)}<ol class="step-list">${q.steps.map(s=>`<li>${courseText(s)}</li>`).join('')}</ol></div></details></section>`;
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

function bindChapterPaper(subject,chapter,root) {
 // One keyboard is attached on first focus for each card, not during full-paper rendering.
 const mathOnFocus=(container,fields)=>container.addEventListener('focusin',()=>attachMathPad(container,fields),{once:true});
 root.querySelectorAll('[data-written]').forEach(card=>{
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
