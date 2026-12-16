# Case Shift Budget

Compare an eight-bit-per-character transmission baseline with an explicitly invented six-bit destination model, count case-change markers, and show the largest complete prefix that fits a selected output capacity.

**[Open the utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0006-conversion-budget/)** · [Source](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0006-conversion-budget) · [RFC 6](https://www.rfc-editor.org/rfc/rfc6.txt) · [Official status](https://www.rfc-editor.org/info/rfc6) · [Errata](https://www.rfc-editor.org/errata/rfc6)

## Community benefit

Estimate how repeated changes between uppercase and lowercase can exhaust a small text buffer. Intended audience: Students and people learning why converting text can expand a buffer.

## Run and test

Serve this folder with `python3 -m http.server 8000`, then open http://localhost:8000.
No build step or runtime dependencies. ES modules require HTTP serving rather than opening index.html as a file.
Run `node --test` or `npm test` with Node 22 or later. Tests cover behavior, invalid inputs and boundary cases.
All calculations, previews and exports work offline after the page and modules load. There is no service worker; offline reload is not guaranteed. No input is sent or persisted, and there is no tracking.

## Source evidence and status

Unnumbered paragraph beginning BB&N is prepared: 6/7/8/9-bit codes, one-for-one conversion to 8-bit ASCII, host-specific tables and possible overflow from case shifts.

Official status: **UNKNOWN** (Legacy), not HISTORIC. This 1969 discussion is not a current Internet standard.
The complete cached text was read and its SHA-256 verified: `4b0f9cfe85c725af6c86eb1fa1fa1d8634146d2bbb9d2e45ab9958b28938fd14`.
Source format: txt. Reviewed 17 December 2026 (Asia/Kolkata).
The official errata search reported no matching records when reviewed. The header says 10 April 1969; the metadata gives April 1969. This site uses month/year.
The note gives no character tables or complete control format. It discusses two conversion bits as a possibility, not a finalized design.
Official JSON metadata lists no formal obsoleting or updating RFCs, so no successor is asserted.

## Original interpretation and limitations

Original toy model, not a historical codec. The destination has two abstract case banks: A–Z and a–z share letter slots, while digits, space, newline and . , ! ? - are case-neutral. Each character uses one six-bit slot; changing bank adds one marker slot. The selected initial bank applies at the start of each run; newline preserves the bank and no final reset is appended. No numeric code assignments are made. Capacity counts six-bit slots, not bytes. A marker and its character must fit together; at the first overflow we stop accepting input, even if a later character would fit. Full-message totals still count the entire text. The eight-bit-per-character network baseline excludes these destination markers. Real host tables, timing, packet overhead, overflow likelihood and recovery are unspecified.

## Example

Load “Alternating case”: aAaA, initial uppercase, capacity 6. Four characters require eight destination slots: four characters plus four markers. Only aAa fits. Change the capacity to 8, then the text to AAAA. Explain why 4 characters can need either 4 or 8 slots in this model.

## Publication and contribution

Prepared for the daily runner to test and publish. Pages serves `main` at `/`; assets use relative paths and `.nojekyll` disables Jekyll. The source/Pages links above are intended publication destinations, not a claim of current deployment.
Report problems with a source section, expected behavior and a reproducible input. [PROMOTION.md](PROMOTION.md) contains prepared sharing copy and a teaching exercise; no messages are posted automatically.
`ci/test.yml` is an inactive optional Actions template. The current publisher cannot upload `.github/workflows` files. The daily runner enforces local tests before publication.
Original code is MIT licensed; referenced RFCs retain their own notices. Independent project, not affiliated with the IETF or RFC Editor.
