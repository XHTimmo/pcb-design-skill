# 个人电路与 PCB 设计规范工程

本工程是当前工作区设计习惯的唯一维护源。后续新增习惯、修改布局思路、整理设计反馈，统一从这里更新。

Skill 名称：`pcb-design-preferences`，当前版本号以 [package.json](package.json) 为准。

## 从哪里修改

| 需要修改的内容 | 文件 |
| --- | --- |
| 长期设计偏好、适用范围、优先级 | [references/preferences.md](skills/pcb-design-preferences/references/preferences.md) |
| 设计执行顺序和资料加载方式 | [SKILL.md](skills/pcb-design-preferences/SKILL.md) |
| 原理图表达与标注方法 | [references/schematic.md](skills/pcb-design-preferences/references/schematic.md) |
| PCB 布局思路 | [references/placement.md](skills/pcb-design-preferences/references/placement.md) |
| 布线、铺铜和散热方法 | [references/routing.md](skills/pcb-design-preferences/references/routing.md) |
| 铜净距、过孔丝印退让、阻焊及测试空间 | [references/clearances.md](skills/pcb-design-preferences/references/clearances.md) |
| 交付与检查流程 | [references/review.md](skills/pcb-design-preferences/references/review.md) |
| 已完成设计的反馈与经验 | [examples/README.md](skills/pcb-design-preferences/examples/README.md) |
| 每次更新的说明 | [CHANGELOG.md](CHANGELOG.md) |

`preferences.md` 保存“用户选择什么”；各领域参考文档保存“怎样落实与检查”。引用偏好 ID，避免在多处维护相互冲突的同一条规则。

## 当前状态

- 已确认：在当前工作区集中维护此 Skill，后续设计读取并遵循已确认的规范。
- 已有设计默认在目标板卡上直接修改。迭代方式 `W-003` 见 [偏好清单](skills/pcb-design-preferences/references/preferences.md)，操作定位、文档关联和按板卡导出的检查方法见审查文档。
- 已确认的接口贴边布局偏好 `PCB-001`、默认位号丝印清理偏好 `PCB-002`、丝印几何避让偏好 `PCB-003`、正交出线 `PCB-004`、整数器件坐标 `PCB-005`、相邻器件边缘对齐 `PCB-006` 见 [偏好清单](skills/pcb-design-preferences/references/preferences.md)，实施和检查方法见布局、布线与审查文档。
- 已确认间距审查偏好 `PCB-007～PCB-009`：非预期连接铜对象留合理净距、过孔与丝印正净距退让、过孔避让测试面和探针操作区。同网络不免检，项目分别记录下限、布局目标与实测值；不从截图推断或设定跨项目固定毫米数，实施见 [clearances.md](skills/pcb-design-preferences/references/clearances.md)。
- `PCB-011` 优先简化满足约束且长度不增加的走线，`PCB-012` 要求在最终铜形上检查电源和回流路径的局部缩颈。见[布线方法](skills/pcb-design-preferences/references/routing.md)和[审查要求](skills/pcb-design-preferences/references/review.md)。
- 已确认导线转角偏好 `PCB-010`：PCB 各铜层走线不得直接直角拐弯，优先采用 45° 倒角或相切圆弧；仍须满足 `PCB-004` 的焊盘首段正交出线，不改变原理图、丝印或板框风格，实施与检查见布线及审查文档。
- 原理图、布局、布线和审查文档已经提供工程基线。它们用于组织工作，未标记为你的个人习惯。
- 已收录 [AMS1117 案例](skills/pcb-design-preferences/examples/ams1117-5v-3v3.md)。它的排针、25 × 20mm 板框和 300mA 目标均属于该项目。

## 安装与更新

首次安装完整 Pi 包：

```sh
pi install git:github.com/XHTimmo/pcb-design-skill
```

从 v0.1.8 起，打开 Pi 时会在后台检查最新 GitHub Release。有新版时，界面会显示当前版本、最新版本和更新说明入口。使用启动提醒需要加载完整包；仅配置 `skills/` 目录会加载设计规范文档。

- 通过上述命令安装的用户，在终端运行 `pi update git:github.com/XHTimmo/pcb-design-skill`。
- 通过本地 Git 目录安装的用户，在该目录运行 `git pull --ff-only`。
- 更新完成后，在已打开的 Pi 中执行 `/reload`。

## 在当前工作区使用

工作区的 `.pi/settings.json` 已配置：

```json
{
  "skills": ["../pcb-design-skill/skills"]
}
```

Pi 从项目 `.pi/` 目录解析这个相对路径，读取本工程的 `skills/`。工作区根目录的 `AGENTS.md` 也提醒设计前读取 Skill。没有复制第二份规范，也没有修改用户的全局配置。

在正在运行的 Pi 会话中执行一次：

```text
/reload
```

随后可以显式调用：

```text
/skill:pcb-design-preferences 设计一个电源模块
```

后续修改完成后执行 `/reload` 重新加载。Skill 是否能自动匹配取决于名称、描述及宿主的资源加载状态；显式调用可以确保读取。

## 提交修改建议

有仓库访问权限的用户可直接打开 [设计规范修改 Issue](https://github.com/XHTimmo/pcb-design-skill/issues/new?template=design-feedback.md)，写明当前做法、期望结果和适用范围，然后提交。已有反馈可在 [Issue 列表](https://github.com/XHTimmo/pcb-design-skill/issues) 中跟进。

## 如何新增或更新习惯

你可以直接修改文档，也可以在对话中说明，例如：“把输入接口优先放在左侧写入通用偏好”“0805 只用于手焊模块，不作为所有项目的默认封装”。

更新时遵循下面的顺序：

1. 判断反馈属于本项目修正、待确认候选，还是明确的长期偏好。
2. 在 `preferences.md` 记录适用范围、规则级别、内容和来源；只有明确的长期要求才标记为“已确认”。
3. 如规则改变执行方法，同步对应领域参考文档；只引用偏好 ID，不复制另一份数值。
4. 记录例外和取舍。普通实现细节可以在已授权范围内处理，不因维护规范而增加逐项审批。
5. 在 `CHANGELOG.md` 写明改动。正式发布时同步更新 `package.json` 版本号，并建立同版本的稳定 GitHub Release（标签 `v主版本.次版本.修订号`），供启动提醒查询。
6. 重新加载 Skill，并在下一次设计报告中说明相关偏好如何落实。

明确的新要求可以直接记录。含义仍不清楚的反馈先保留原话和适用项目，避免自行扩大范围。

## 目录

```text
pcb-design-skill/
├── README.md
├── package.json
├── CHANGELOG.md
└── skills/
    └── pcb-design-preferences/
        ├── SKILL.md
        ├── references/
        │   ├── preferences.md
        │   ├── schematic.md
        │   ├── placement.md
        │   ├── routing.md
        │   ├── clearances.md
        │   └── review.md
        └── examples/
            ├── README.md
            ├── ams1117-5v-3v3.md
            └── assets/
```

Pi 包包含设计规范文档及启动更新提醒扩展。嘉立创EDA操作方法由工具 Skill 和目标版本的 API 文档提供。
