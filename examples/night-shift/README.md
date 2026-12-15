# 修复跨午夜工时 · Night shift

从 23:50 到次日 00:10 明明只过了 20 分钟，[原函数](shift.py) 却算出了 −1420。这个例子用三项测试比较不同修复方案。输入是有效的 24 小时制 `HH:MM` 时间，班次短于 24 小时，起止相同按 0 分钟计。

The [original function](shift.py) reports −1420 minutes for a 20-minute shift across midnight. Inputs are valid 24-hour `HH:MM` times. Shifts last less than a day, so identical times mean zero minutes.

| [用例 · Test](test_shift.py) | 开始 · Start | 结束 · End | 预期分钟 · Expected minutes |
|---|---|---|---:|
| 白天 · Daytime | 09:00 | 17:30 | 510 |
| 跨午夜 · Overnight | 23:50 | 00:10 | 20 |
| 起止相同 · Same time | 08:00 | 08:00 | 0 |

## 一条命令离线体验 · Run the offline demo

在本目录运行以下命令。只需 Python 3.6 或更高版本，无需安装 RelayDesk 或配置 API Key。

Run this command from this directory with Python 3.6 or later. No RelayDesk installation or API key is required.

```sh
python -B demo.py
```

[脚本](demo.py)在内存中切换四份预置实现，用相同的三项 `unittest` 测试逐一验证。它不会调用模型或改写文件。原始版本跨日失败，`<=` 版本在起止相同时失败，取模和 `<` 版本都通过。仅当 12 个结果全部符合预期时，脚本才返回退出码 0。

The [script](demo.py) runs the same three `unittest` cases against four preset implementations in memory. It makes no model calls and leaves files untouched. The original fails overnight, and `<=` fails at equal times. Modulo and `<` pass all three cases. Exit code 0 means all 12 outcomes matched expectations.

## 分别测试原版和修复版 · Test the two files separately

在本目录运行以下两条命令。只需 Python 3，使用标准库，无需 API Key。第一条故意保留一次失败，第二条使用[参考修复](solution/shift.py)重跑相同测试，原文件保持不变。

Run these commands from this directory with Python 3. They use only the standard library and need no API key. The first run fails one test by design. The second loads the [reference fix](solution/shift.py) without modifying the original file.

**1. 原始版本 · Baseline** — `test_cross_midnight` fails with `-1420 != 20`.

```sh
python -B -m unittest discover -v
```

**2. 参考修复 · Reference fix** — 三项全部通过 · All three tests pass.

```sh
python -B -c "import sys, unittest; sys.path.insert(0, 'solution'); unittest.main('test_shift', verbosity=2)"
```

## 在 RelayDesk 中比较草稿 · Compare drafts in RelayDesk

1. 在 RelayDesk 0.6.0 中打开本目录，进入「协作模型 → 项目子代理」。仅引用 `shift.py` 和 `test_shift.py`。
2. 用已配置的模型独立修复同一函数。发送前核对接收模型和文件范围，模型服务可能收费。
3. 完成后在「子代理 → 验证副本」中勾选两份草稿，选择「已选文件」和「Python unittest」。检查代码和命令后再批准运行。测试以本机用户权限执行。

> 只修改 shift.py，保留全部测试。一个子代理用条件分支处理跨日，另一个用取模计算。请各自解释为什么起止相同时返回 0。

Open this folder in RelayDesk 0.6.0. Under **协作模型 → 项目子代理**, attach only `shift.py` and `test_shift.py`. Ask two configured agents to fix `shift.py` independently, one using a conditional and one using modulo. Keep the tests unchanged. Check the recipients and files before sending. Provider charges may apply.

Open **子代理 → 验证副本**, select both drafts, then choose **已选文件** and **Python unittest**. Review the code and command before approving. Tests run with your local account’s permissions.

**边界条件 · Edge case** — 若用 `end_minutes <= start_minutes` 判断跨日，起止相同会算成 1440 分钟。Using `<=` instead of `<` makes the equal-time test fail with `1440 != 0`.
