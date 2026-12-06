# The 2027 Chaos Forecast Open

[![make.fun](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/vansouthrace/chaos-forecast-2027/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/vansouthrace/chaos-forecast-2027/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

Entry for [The 2027 Chaos Forecast Open](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b) on make.fun.

## The entry (111 / 140 chars)

> 2027: your landlord texts a new rent every Monday; by Friday the flat costs more than the job that pays for it.

## How it was chosen

Seven candidates were drafted in-session and judged against the strongest
visible entries ("In 2027 grocery stores post exchange rates at the till:
eggs up 9% since you walked in...", "2027: the line at the food bank passes
the shuttered bank...", "The Nurse's Pension: 412,000 Gone in a Year",
"Rent Costs More Than My Salary"). The winner is one concrete scene with a
believable mechanism — a rent text every Monday that outruns the paycheque by
Friday — instead of restating the grocery-price angle or the bare rent claim.
It keeps the rent idea but gives it a clock and a sender.

## Run it

```sh
node main.ts
# writes /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output)
```

`main.ts` is Node 22, stdlib only, and enforces the 140-character gate before
writing.

## Verification

Ran locally with Node 24: `main.ts` writes `entry.txt` with exactly the line
above — 111 characters, UTF-8, inside the 1–140 gate.

## License

MIT — see [LICENSE](LICENSE).
