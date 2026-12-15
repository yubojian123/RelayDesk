<p align="center"><img src="assets/logo.png" alt="" width="64"></p>

<h1 align="center">RelayDesk</h1>

<p align="center"><strong>A multi-agent workspace for Windows. Choose your team, divide the work, and decide who brings it together.</strong></p>

<p align="center">
  Windows x64 · v0.6.0 · <a href="README.md">简体中文</a> · <a href="https://yubojian123.github.io/RelayDesk/?lang=en">Interactive demo</a> · <a href="https://yubojian123.github.io/RelayDesk/assets/relaydesk-demo.mp4">Product video</a> · <a href="examples/night-shift/README.md">Offline code example</a>
</p>

![Assign roles for research and product launches, save a workflow, then try a team of your own.](assets/relaydesk-demo.gif)

## One team, different ways to work

When you write a paper, you want a reviewer to read the outline before giving feedback. When you plan a product, you might prefer independent opinions before anyone sees the others’ ideas. In RelayDesk you can write instructions for each role and choose which connected model fills it. One model can take on several roles.

| Goal | How the agents work | What you get |
| --- | --- | --- |
| Turn a thesis chapter into a short paper | Work in sequence. Narrow the research question, have a reviewer flag gaps in the evidence, then revise the outline. | An outline showing which claims still need support |
| Choose features for a first release | Assess user needs, development costs and launch risks independently. Choose a model to bring the findings together. | A prioritized feature list with the reasoning behind each trade-off |
| Fix an overnight shift calculation | Ask two project agents for separate fixes. Run the same tests on both and request a peer review if one fails. | A line-by-line diff you can approve before applying |

Just want a few opinions? Mention `@全体` in group chat. Save a workflow as a local template to reuse it later, swap a model or change the order of the steps.

## Try arranging a team

Download and extract the repository. Keep `studio.css`, `studio.js` and the `assets` folder next to [index.html](index.html), open the page and select English. Pick an example, adjust the roles, models and workflow, then copy your plan. You can also explore a five-step case study, enlarge the screenshots or play the video with English and Chinese captions.

The demo works offline without an API key and makes no model calls. To run a live task, use the separately distributed Windows app.

## Get started in the desktop app

1. **Connect your models.** Extract `RelayDesk-0.6.0-windows-x64.zip`, keep `_internal` beside `RelayDesk.exe` and launch the executable. Configure and test each model under **连接设置**.
2. **Assign the work.** In Agent mode, open **任务选项 → 自定义协作流程**. Choose **按顺序讨论** for a sequence or **并行分工** for independent tasks. Add, remove or reorder steps. Give each one a name, a model and instructions.
3. **Choose the final model.** Decide who will turn the results into a summary. For an action plan, open a project or select a window, leave direct answers and project agents off, and choose **生成执行计划**. Save the workflow under **协作模板**. You confirm files and permissions separately when you run a task.
4. **Check before sending.** Review the recipients, files and log excerpts. During a task, click a model’s avatar to see its token usage.

A standard workflow supports 1–12 steps. Parallel tasks can call up to three distinct models at once. A model handles its own tasks one at a time. Setting a token limit makes all calls sequential. To draft changes in separate file copies, open a project and enable **项目子代理** for one to three subtasks.

The app needs Microsoft Edge WebView2 Runtime. This build is unsigned. API connections need an endpoint, model ID and credentials. Codex login requires the local Codex CLI. Live requests may incur charges.

## A case you can reproduce

For this example, Claude and Codex each draft a fix and DeepSeek summarizes the results. You can choose different models and assign different roles in your own workflow.

A shift from **23:50 to 00:10** lasts 20 minutes. The timesheet reports **−1,420**. Both drafts fix that calculation. The difference shows up when the shift starts and ends at 08:00. Here shifts last less than a day, so matching times mean zero minutes.

| Implementation | Overnight | Equal times | Tests passed |
| --- | ---: | ---: | ---: |
| Original | −1,420 min | 0 min | 2 / 3 |
| Draft A · Add a day when the end is at or before the start | 20 min | **1,440 min** | 2 / 3 |
| Draft B · Take the difference modulo 1,440 | 20 min | 0 min | **3 / 3** |
| Revised A · Change `<=` to `<` | 20 min | 0 min | **3 / 3** |

Codex reviews the failure log and Claude revises draft A. Both now pass. We [inspect the diff](assets/05-diff.png), pick the shorter draft B, approve the write and run the suite again in the project.

**How we made the demo** — The case uses screenshots of RelayDesk 0.6.0 in Chinese. The model replies, model IDs and usage figures are simulated. Timings reflect the scripted session. We ran the tests, retest and final check in a temporary sample project.

To reproduce the tests offline, run this command from the repository root with Python 3.6 or later.

```sh
python -B examples/night-shift/demo.py
```

The script runs three tests on each of four preset implementations. The first two rows each have one expected failure. Look for `All 12 outcomes match expectations.` [Inspect the code, tests and reference solution](examples/night-shift/README.md).

<details>
<summary>Run this coding task in the desktop app</summary>

1. Open `examples/night-shift` as the project. Under **协作模型 → 项目子代理**, attach only `shift.py` and `test_shift.py`. Assign two agents to work independently and choose a final model to summarize.

   > Change only shift.py. Keep the tests intact. Have one agent use a conditional and the other use modulo. The shift from 23:50 to 00:10 should last 20 minutes. Equal times should return zero. In the summary, identify inputs where the fixes might disagree.

2. Under **子代理 → 验证副本**, select both drafts, **已选文件** and **Python unittest**. To use **Git 快照** as shown in the video, open the sample as the root of its own Git repository with an existing commit.
3. If a draft fails, ask a peer to review the error before the original author revises the draft. You can authorize one automatic retest. Inspect the diff, approve one draft for the file, then run **项目测试**.

Copies keep edits separate. Test code still runs with your Windows account’s permissions, so review the code and commands first.

</details>

---

This repository contains the demo and runnable Python example. The Windows app is distributed separately. [English captions](assets/relaydesk-demo.en.srt) · [中文字幕](assets/relaydesk-demo.zh-CN.srt) · [Model icon credits](docs/third-party/model-icons.txt) · [Lucide license](docs/third-party/Lucide-LICENSE.txt)
