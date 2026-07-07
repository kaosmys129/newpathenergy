# 逆变器厂家 B2B 国际买家网站总设计 MD

> 文件建议位置：`/docs/website-total-design.md`  
> 使用对象：Antigravity / Cursor / Claude Code / Trae AI  
> 网站类型：Solar Hybrid & Off-grid Inverter Manufacturer B2B Lead Generation Website  
> 核心要求：拒绝 AI 风，拒绝模板感，做成真实新能源制造企业的国际 B2B 官网。

---

## 1. 设计总原则

这个网站不是“AI 生成的科技感官网”，而是一个面向海外经销商、安装商、EPC、项目商、公共机构采购方的真实 B2B 工业产品网站。

设计必须服务三个目标：

1. **让买家相信这是一家真实工厂**
2. **让买家快速理解产品适合什么场景**
3. **让经销商、安装商、EPC 愿意提交询盘**

网站视觉不追求炫技，不使用夸张科技蓝光、过度渐变、抽象 3D 球体、漂浮卡片、AI 生成的人物图片。整体应该是：清晰、专业、可信、工程化、产品导向、场景导向。

---

## 2. 对标网站结构提炼

从 SRNE 网站设计 MD 中可提炼出以下有效结构：

### 2.1 首页结构

首页使用多张 Banner 入口，将用户导向核心产品线，如 C&I Storage Inverter、Residential Hybrid Inverter、Solar Charge Controller 等；随后展示 Solutions、产品分类、Global Partners、News 等模块。

可借鉴的结构逻辑：

- 顶部大 Banner 作为主产品或主方案入口
- Solutions 模块承接不同应用场景
- Product Categories 模块展示核心产品线
- Global Partners / 数字背书模块建立信任
- News / Blog 模块增强企业真实运营感

但是不能照抄 SRNE 内容和视觉，应转换为本逆变器品牌自己的产品和市场定位。

---

### 2.2 产品分类页结构

SRNE 的产品分类页通常采用：

1. 页面 Hero
2. 两个 CTA：Request Demo / Become a Partner
3. 产品子分类 Tab
4. 产品网格卡片
5. Why Choose 模块
6. 应用场景模块
7. FAQ / Know More 模块
8. Contact Form

这个结构非常适合逆变器 B2B 网站，应保留，但需要做得更克制、更真实、更有工程信息密度。

---

### 2.3 Monitoring 页面结构

Monitoring 页面体现了一个重要思路：  
不要只说“我们有监控”，而是拆成不同监控系统、不同适用产品、App 截图、实时数据、故障报警等具体功能。

本网站也应单独设置 Monitoring / Remote O&M 页面，用于说明：

- WiFi / 4G / GPRS 模块
- 实时发电数据
- 电池状态
- 负载状态
- 故障报警
- 经销商远程运维
- PAYGo / RBF 项目数据接口预留

---

### 2.4 Blog 页面结构

SRNE 的 Blog 不只是新闻，还包含行业知识、产品解释、Top list、市场教育内容。这种内容适合做 SEO。

本网站应将 Blog 分成：

- Product Knowledge
- Market Guide
- Installer Guide
- Distributor Guide
- Application Case
- Certification & Compliance

---

## 3. 本网站设计定位

### 3.1 网站一句话定位

**Reliable Hybrid & Off-grid Solar Inverters for Weak-grid and Emerging Markets**

中文理解：

为非洲、南亚、东南亚、拉美等弱网/离网市场提供混网逆变器、离网逆变器和太阳能储能系统解决方案。

---

### 3.2 网站核心买家

网站不是面向普通 C 端用户，而是面向：

- Solar inverter distributor
- Solar installer
- EPC contractor
- Energy service company
- PAYGo / RBF project developer
- Battery system integrator
- Government / public facility project buyer
- Agricultural energy solution provider
- Telecom / remote power system integrator

---

### 3.3 网站核心转化动作

所有页面都应该最终导向以下动作：

- Request Datasheet
- Get Distributor Price
- Become a Distributor
- Ask for System Design
- Download Wiring Diagram
- Request BMS Compatibility List
- Talk to Sales Engineer
- Submit Project Requirement

不要只放 “Contact Us”。B2B 买家需要更明确的行动入口。

---

## 4. 视觉风格规范

### 4.1 整体风格

关键词：

- 工业级
- 清洁能源
- 工程可信
- 国际 B2B
- 产品真实
- 场景清晰
- 不浮夸
- 不 AI 感

页面应该像真实制造企业官网，而不是像 Web3、AI SaaS 或虚拟科技平台。

---

### 4.2 禁止使用的 AI 风元素

开发和设计时明确禁止：

- 大面积紫蓝渐变背景
- 玻璃拟态 glassmorphism
- 发光边框卡片
- 赛博朋克线条
- 抽象 3D 球体
- Midjourney 风格人物图
- 过度圆角的 SaaS 卡片
- 无意义的 AI icon 堆叠
- 夸张阴影和悬浮动画
- “未来感城市”“蓝色数据隧道”等空泛背景
- 所有看起来像 AI 模板站的视觉组合

---

### 4.3 推荐视觉语言

推荐使用：

- 真实产品白底图
- 逆变器安装现场图
- PV + Battery + Inverter + Load 系统示意图
- 弱网家庭、小商户、农场、诊所、学校等真实场景图
- 工程线框图
- 技术参数表
- 认证文件卡片
- 安装商培训照片
- 备件仓 / 测试实验室 / 生产线照片
- 简洁的电流流向图
- 对比表格
- 系统配置卡片

---

## 5. 色彩系统

### 5.1 主色

```css
--color-primary: #0B3A5B;      /* 深海军蓝，体现工业与可靠 */
--color-secondary: #0F6B4F;    /* 能源绿色，用于强调可再生能源 */
--color-accent: #F2A900;       /* 太阳能琥珀色，用于 CTA 和关键数据 */
--color-dark: #101820;         /* 标题深色 */
--color-body: #344054;         /* 正文灰蓝 */
--color-muted: #667085;        /* 辅助文本 */
--color-border: #D0D5DD;       /* 分割线 */
--color-bg: #F7F9FB;           /* 浅灰背景 */
--color-white: #FFFFFF;
```

### 5.2 使用比例

- 白色/浅灰背景：70%
- 深蓝标题和导航：15%
- 绿色能源强调：10%
- 琥珀色 CTA：5%

不要让页面变成全蓝色科技站。深蓝只用于导航、标题、页脚、局部区块。

---

## 6. 字体与排版

### 6.1 字体建议

英文：

```css
font-family: Inter, "Helvetica Neue", Arial, sans-serif;
```

技术参数和数字：

```css
font-family: "IBM Plex Sans", Inter, Arial, sans-serif;
```

### 6.2 字号建议

```css
Hero H1: 52px / 60px
Page H1: 44px / 52px
Section H2: 36px / 44px
Card Title: 20px / 28px
Body Large: 18px / 30px
Body: 16px / 26px
Small: 14px / 22px
Spec Table: 14px / 22px
```

### 6.3 排版原则

- 标题短，正文具体
- 避免大段营销空话
- 每个模块尽量有技术信息或场景信息
- 数字、功率、认证、应用要突出
- 卡片信息密度适中，不做空白过大的 AI 风布局

---

## 7. 页面整体信息架构

```txt
Home
About Us
Products
  - Hybrid Inverter
    - OCT-S-I 8/10/12kW Hybrid Inverter
  - Off-grid Inverter
    - BIN-S-I 6kW Off-grid Inverter
  - Product Comparison
Solutions
  - Home Backup Power
  - Small Business Backup
  - Farm & Agricultural Energy
  - Clinic / School Critical Power
  - Diesel Generator Replacement
Markets
  - Nigeria
  - Kenya
  - South Africa
  - Pakistan
  - Southeast Asia Islands
  - Latin America
Monitoring
Support
  - Downloads
  - Certifications
  - BMS Compatibility
  - Installation Guide
  - FAQ
Projects / Case Studies
Blog
Become a Distributor
Contact Us
```

---

## 8. 首页设计规范

### 8.1 首页设计目标

首页必须让访问者在 5 秒内知道：

- 这家公司做 hybrid inverter 和 off-grid inverter
- 产品重点服务弱网/离网/柴油替代市场
- 适合经销商、安装商、EPC、项目商合作
- 有明确的产品资料和合作入口

---

### 8.2 首页模块顺序

```txt
1. Header + Mega Menu
2. Hero Banner
3. Trust Bar / Quick Facts
4. Market Pain Points
5. Product Series Overview
6. Solution Packages
7. Why Our Inverters Fit Weak-grid Markets
8. Application Scenarios
9. Market Entry Sections
10. Monitoring & Remote O&M
11. Certifications & Compatibility
12. Distributor Program CTA
13. News / Technical Articles
14. Final Inquiry CTA
15. Footer
```

---

### 8.3 Hero Banner

#### 视觉

左侧文字，右侧产品组合图或系统图。

右侧不要使用 AI 抽象图，应使用：

- 两台逆变器产品图
- 光伏板
- 电池包
- 家庭/小商户负载图标
- 简洁电流流向线

#### 文案

```txt
Reliable Hybrid & Off-grid Solar Inverters for Weak-grid Markets

Smart PV + Battery + Grid/Generator power systems for homes, shops, farms, clinics and public facilities.
```

#### CTA

```txt
Primary CTA: Get Product Datasheet
Secondary CTA: Become a Distributor
Text Link: View System Solutions
```

---

### 8.4 Trust Bar

使用真实、可验证、可后续替换的数据，不要编假数字。

```txt
Dual Product Lines
Hybrid + Off-grid

Up to 12kW
Residential & SME Backup

Up to 9 Units Parallel
Expandable Off-grid System

CE / IEC / NRS / EN
Certification Files Available
```

---

### 8.5 Market Pain Points

用买家语言，不要用空泛营销词。

```txt
Frequent Blackouts
Grid instability interrupts homes, shops and essential services.

High Diesel Cost
Generators are expensive to run and maintain.

Battery Upgrade Demand
Users want systems that can start small and expand later.

Installer Complexity
BMS compatibility, wiring, load priority and after-sales support matter.

Weak Local Service
Distributors need spare parts, training and fast technical response.
```

---

### 8.6 Product Series Overview

#### OCT-S-I Hybrid Inverter Card

```txt
OCT-S-I 8/10/12kW Hybrid Inverter

For high-load homes, villas, farms and small business backup systems.

Key Points:
- 48V low-voltage battery system
- 1.5x PV oversizing
- 65–500Vdc wide MPPT
- Load + Smart Load output
- Grid / PV / battery energy management
- Suitable for diesel generator replacement
```

#### BIN-S-I Off-grid Inverter Card

```txt
BIN-S-I 6kW Off-grid Inverter

For weak-grid homes, small shops, rural backup and light productive use.

Key Points:
- 6kW output
- 8000W max PV input
- 500Vdc high PV input
- Dual MPPT
- Built-in ATS
- Battery-free operation
- Up to 9 units in parallel
```

---

## 9. 产品分类页设计规范

### 9.1 页面结构

```txt
1. Product Category Hero
2. Category Navigation Tabs
3. Product Grid
4. Product Selection Guide
5. Why Choose This Product Type
6. Application Scenarios
7. Product Comparison Table
8. Downloads CTA
9. FAQ
10. Inquiry Form
```

---

### 9.2 Product Grid 卡片规范

每个产品卡片必须包含：

```txt
Product Image
Product Name
Power Rating
Phase / Battery Type
MPPT / PV Input Summary
Application Tags
3-4 Core Features
CTA: View Details
CTA: Download Datasheet
```

卡片不要做成电商风，也不要做成 SaaS 风。应该像工业产品目录，但更现代。

---

## 10. 产品详情页设计规范

### 10.1 OCT-S-I 8/10/12kW Hybrid Inverter

页面结构：

```txt
1. Product Hero
2. Key Feature Badges
3. Designed for These Applications
4. Energy Flow / System Diagram
5. Core Technology Explanation
6. Technical Specification Table
7. Smart Load Explanation
8. Recommended System Packages
9. Certification & Documents
10. BMS Compatibility
11. Installation & Service Support
12. FAQ
13. Inquiry CTA
```

#### 重点文案方向

```txt
Do not sell it as only an inverter.
Sell it as a hybrid energy center for weak-grid homes, small businesses and farms.
```

#### 关键卖点

```txt
- 8/10/12kW output for high-load backup
- 48V battery system for mature supply chain
- Smart Load for critical and non-critical load control
- 1.5x PV oversizing for better daily generation
- Wide MPPT range for flexible rooftop installation
- Grid + PV + Battery + Generator-ready system design
```

---

### 10.2 BIN-S-I 6kW Off-grid Inverter

页面结构：

```txt
1. Product Hero
2. Key Feature Badges
3. Weak-grid Use Case Explanation
4. PV + Battery + Grid/Generator System Diagram
5. Core Technology Explanation
6. Technical Specification Table
7. Parallel Expansion Explanation
8. Recommended System Packages
9. Distributor Sales Kit
10. FAQ
11. Inquiry CTA
```

#### 重点文案方向

```txt
Position it as a channel-entry product for emerging markets.
It should look practical, affordable, expandable and easy to sell.
```

#### 关键卖点

```txt
- 6kW mainstream power range
- 8000W PV input
- 500Vdc high PV input
- Dual MPPT
- Built-in ATS
- Battery-free operation
- Dual output smart load management
- Up to 9 units parallel
```

---

## 11. Solutions 页面设计规范

### 11.1 Solutions 总页

Solutions 不要做成四张空泛图片卡片，而是做成“买家能直接拿去卖”的系统包。

页面结构：

```txt
1. Hero: Solar Inverter Solutions for Real Weak-grid Applications
2. Solution Package Grid
3. How to Choose the Right System
4. Typical Load Examples
5. ROI / Diesel Saving CTA
6. Request System Design Form
```

---

### 11.2 方案卡片

每个方案卡片包含：

```txt
Pain Point
Recommended Inverter
Typical Battery Capacity
Typical PV Capacity
Target Buyer
Main Loads
Value Proposition
CTA
```

---

### 11.3 具体方案

#### Home Backup Power

```txt
Target:
Weak-grid homes, urban houses, rural homes

Recommended:
BIN-S-I 6kW or OCT-S-I 8kW

Loads:
Lights, fans, refrigerator, WiFi, CCTV, TV, small pump

Value:
Keep essential appliances running during blackouts.
```

#### Small Business Backup

```txt
Target:
Shops, salons, clinics, offices, POS businesses

Recommended:
BIN-S-I 6kW or parallel system

Value:
Reduce diesel cost and protect business hours.
```

#### Farm & Agricultural Energy

```txt
Target:
Farms, cooperatives, irrigation, cold storage

Recommended:
BIN-S-I parallel system or OCT-S-I 10/12kW

Value:
Support productive energy use and reduce generator dependence.
```

#### Clinic / School Critical Power

```txt
Target:
Clinics, schools, community centers

Recommended:
OCT-S-I 10/12kW

Value:
Prioritize critical loads and maintain essential services.
```

#### Diesel Generator Replacement

```txt
Target:
Homes, shops, farms and public facilities using diesel generators

Recommended:
BIN-S-I 6kW + battery + PV or OCT-S-I hybrid system

Value:
Lower fuel cost, reduce noise, reduce maintenance.
```

---

## 12. Market 页面设计规范

Market 页面用于 SEO 和区域销售转化。

页面结构：

```txt
1. Country/Region Hero
2. Local Power Problem
3. Recommended Product
4. Typical System Package
5. Target Buyer Profiles
6. Certification / Compliance Notes
7. Distributor Cooperation Model
8. FAQ
9. Inquiry CTA
```

---

### 12.1 Nigeria 页面

```txt
Headline:
Solar Inverters for Nigeria Weak-grid and Diesel Replacement Market

重点：
- Frequent power outages
- High diesel cost
- Homes and small businesses need backup
- BIN-S-I 6kW as channel-entry product
- OCT-S-I 8/10kW for higher-value backup systems
```

---

### 12.2 Kenya 页面

```txt
Headline:
Off-grid and Hybrid Solar Inverters for Kenya Homes, Farms and Small Businesses

重点：
- PAYGo / off-grid channel maturity
- Farms, small shops, clinics and schools
- Need installer support and reliable service
```

---

### 12.3 South Africa 页面

```txt
Headline:
Hybrid Inverters for South Africa Residential and Backup Power Market

重点：
- Hybrid inverter awareness is high
- Certification and local installer trust are critical
- OCT-S-I 8/10/12kW should be positioned against established hybrid brands
```

---

### 12.4 Pakistan 页面

```txt
Headline:
6kW Off-grid and Hybrid Solar Inverters for Pakistan Load Shedding Market

重点：
- Load shedding
- High temperature
- Voltage fluctuation
- Price-sensitive but large demand
- BIN-S-I 6kW is the main product
```

---

## 13. Monitoring 页面设计规范

页面目标：增强产品“可运维、可项目化、适合渠道”的信任。

结构：

```txt
1. Hero: Remote Monitoring for Inverter and Energy Storage Systems
2. Monitoring Options
   - WiFi
   - 4G / GPRS
   - App
   - Web Portal
3. What Users Can See
   - PV generation
   - Battery SOC
   - Load consumption
   - Grid/generator status
   - Fault alarms
4. Distributor Value
   - Remote diagnosis
   - Lower service cost
   - Better after-sales response
   - Project data visibility
5. PAYGo / RBF Ready Direction
6. App Screenshot Area
7. CTA: Request Monitoring Solution
```

---

## 14. About Us 页面设计规范

页面不要写成空泛公司介绍，应解决新品牌信任问题。

结构：

```txt
1. Hero: Built for Reliable Solar Power in Weak-grid Markets
2. Who We Are
3. What We Manufacture
4. Engineering & Quality Control
5. Certification Support
6. Emerging Market Understanding
7. Distributor Support
8. Factory / Lab / Production Images
9. CTA: Request Company Profile
```

---

## 15. Support 页面设计规范

Support 是 B2B 转化关键页面，不是附属页面。

结构：

```txt
1. Support Hero
2. Downloads Center
3. Certification Files
4. BMS Compatibility List
5. Installation Manuals
6. Wiring Diagrams
7. Troubleshooting Guide
8. Spare Parts Support
9. Installer Training
10. After-sales Contact
```

---

## 16. Blog / Industry 页面设计规范

Blog 不要只发公司新闻。要做 SEO 和买家教育。

分类：

```txt
Product Knowledge
Market Guide
Installer Guide
Distributor Guide
Certification & Compliance
Application Case
Company News
```

文章卡片包含：

```txt
Category
Title
Short excerpt
Reading time
Related product
CTA: Read More
```

---

## 17. Projects / Case Studies 页面设计规范

如果真实案例不足，可以先做“Application Stories”而不是虚构项目。

结构：

```txt
1. Hero
2. Filter by Application
   - Home
   - Shop
   - Farm
   - Clinic
   - School
   - Island
   - Telecom
3. Case Cards
4. System Configuration
5. Result / Value
6. Related Product
7. CTA: Design Similar System
```

注意：不能编造具体国家、客户名、安装数量，除非有真实资料。

---

## 18. Contact 页面设计规范

Contact 页面必须针对 B2B 买家设计，不只是普通留言表单。

字段：

```txt
Name
Company
Country
Email
WhatsApp / Phone
Buyer Type
Interested Product
Estimated Quantity
Application Scenario
Message
Optional File Upload
```

Buyer Type：

```txt
Distributor
Installer
EPC
Project Developer
Battery Integrator
Government / Public Institution
Retailer
End User
```

---

## 19. 组件设计规范

### 19.1 Header

要求：

- 白底或深蓝顶栏
- Logo 左侧
- Mega Menu 清晰
- CTA 固定为 Become a Distributor
- 移动端菜单简洁

导航：

```txt
Products
Solutions
Markets
Monitoring
Support
Blog
About
Contact
```

---

### 19.2 Product Card

```txt
Image
Category Tag
Product Name
Power Rating
Key Specs
Application Tags
View Details
Download Datasheet
```

样式：

- 白底
- 细边框
- 轻微阴影
- 产品图真实
- 不使用夸张 hover 动效

---

### 19.3 CTA Section

CTA 不能空泛，应根据页面场景变化。

示例：

```txt
Need a 6kW off-grid inverter for your market?
Get distributor price and datasheet today.
```

```txt
Planning a backup power project?
Send us your load list and our engineer will suggest a system configuration.
```

---

## 20. 图片使用规范

### 20.1 优先使用

- 产品实拍图
- 产品白底图
- 安装现场图
- 系统接线图
- 工程图
- 生产线图
- 测试实验室图
- 包装出货图
- 经销商培训图

### 20.2 禁止使用

- AI 生成欧美家庭假笑图
- AI 生成工程师握手图
- 虚假的大型电站背景
- 无产品关联的抽象科技图
- 不真实的漂浮逆变器图
- 过度精修的 3D 产品图，除非产品本身有真实建模

---

## 21. 文案风格规范

### 21.1 文案原则

- 具体
- 工程化
- 场景化
- 少形容词
- 多参数
- 多使用买家语言
- 不写空话

### 21.2 禁止句式

避免：

```txt
Empowering the future of green energy
Revolutionary intelligent energy ecosystem
Your trusted partner for a sustainable tomorrow
Advanced technology with unlimited possibilities
AI-powered innovative energy transformation
```

这些句子太像 AI 模板，没有销售力量。

### 21.3 推荐句式

使用：

```txt
Keep lights, fans, WiFi and refrigerators running during blackouts.

Reduce generator runtime by combining PV, battery and smart load control.

Start with a 6kW system and expand later with parallel units.

Separate critical loads from non-critical loads to extend backup time.

Help installers reduce wiring mistakes with clear diagrams and training materials.
```

---

## 22. SEO 设计规范

每个页面必须有：

```txt
Unique Title
Unique Meta Description
One H1
Clear H2/H3 Structure
Product Schema
Breadcrumb Schema
FAQ Schema
Open Graph Image
Internal Links
Download CTA
Inquiry CTA
```

重点关键词：

```txt
hybrid solar inverter manufacturer
off-grid inverter manufacturer
6kW off-grid inverter
8kW hybrid inverter
10kW hybrid inverter
12kW hybrid inverter
solar inverter for weak grid
solar inverter for Nigeria
hybrid inverter South Africa
off-grid inverter Pakistan
diesel generator replacement solar system
solar inverter distributor
```

---

## 23. Antigravity 总开发 Prompt

```markdown
You are building a real international B2B website for a solar hybrid and off-grid inverter manufacturer.

Read `/docs/website-total-design.md` carefully and strictly follow it.

The most important design requirement:
Avoid AI-looking website design. Do not use glassmorphism, neon gradients, abstract 3D shapes, fake futuristic backgrounds, AI-generated people, floating cards, or generic SaaS template sections.

The website must look like a real solar inverter manufacturer website for overseas distributors, installers, EPC contractors and project buyers.

Use the SRNE benchmark design only as structural reference:
- home hero and product/solution blocks
- product category hero + CTA + tabs + product grid
- why choose sections
- application scenario sections
- monitoring page structure
- FAQ and contact form structure
- global partner / news credibility sections

Do not copy SRNE brand, content, images, layout details, colors or wording.

Build the website with:
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- responsive layout
- clean content data models
- SEO metadata
- reusable components

Core product lines:
1. OCT-S-I 8/10/12kW Hybrid Inverter
2. BIN-S-I 6kW Off-grid Inverter

Core audience:
- distributors
- installers
- EPC companies
- energy service companies
- weak-grid market buyers
- public facility project buyers
- agricultural energy project buyers

Core website message:
Reliable hybrid and off-grid solar inverters for weak-grid, backup power and diesel replacement applications.

Build all core pages:
- Home
- About Us
- Products
- Product Detail Pages
- Solutions
- Market Pages
- Monitoring
- Support / Downloads
- Certifications
- BMS Compatibility
- Blog
- Projects
- Become a Distributor
- Contact

Every page must include practical B2B conversion CTAs:
- Get Product Datasheet
- Get Distributor Price
- Become a Distributor
- Request System Design
- Talk to Sales Engineer
```

---

## 24. 最终验收标准

网站完成后，用以下标准检查：

```txt
1. 第一屏是否能看出是逆变器厂家？
2. 是否能看出主打 hybrid inverter 和 off-grid inverter？
3. 是否能看出适合弱网、离网、停电、柴油替代市场？
4. 是否有清晰的产品分类和详情页？
5. 是否有解决方案，而不是只列产品？
6. 是否有经销商合作入口？
7. 是否有资料下载入口？
8. 是否有 BMS、认证、安装、售后支持内容？
9. 是否有面向重点国家的 SEO 页面？
10. 是否避免了明显 AI 风？
11. 是否没有使用假客户、假项目、假认证？
12. 是否适合真实海外买家询盘？
```

---

## 25. 一句话设计结论

这个网站应该像一个真实、克制、专业的新能源制造商官网：  
**用产品图、系统图、场景图、参数表、认证资料、安装支持和经销商合作机制建立信任，而不是用 AI 风视觉制造虚假的科技感。**
