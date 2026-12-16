# Sharing kit — Case Shift Budget

## One-sentence benefit

Estimate how repeated changes between uppercase and lowercase can exhaust a small text buffer.

## Short share post

Try Case Shift Budget: Estimate how repeated changes between uppercase and lowercase can exhaust a small text buffer. A free, interactive educational tool inspired by RFC 6. https://sreenivas-sadhu-prabhakara.github.io/rfc-0006-conversion-budget/

## Longer community post

RFC 6 records a discussion of converting host-specific character codes to eight-bit ASCII for transmission and back at the destination. It raises a practical concern: preserving uppercase and lowercase with shift markers could overflow a buffer. The source supplies no conversion tables or shift codes, so this calculator uses a deliberately small, labelled model to explore that concern.

Compare an eight-bit-per-character transmission baseline with an explicitly invented six-bit destination model, count case-change markers, and show the largest complete prefix that fits a selected output capacity. Estimate how repeated changes between uppercase and lowercase can exhaust a small text buffer. This is an original educational interpretation of a 1969 document with official status UNKNOWN, not a current standard. Original toy model, not a historical codec. The destination has two abstract case banks: A–Z and a–z share letter slots, while digits, space, newline and . , ! ? - are case-neutral. Each character uses one six-bit slot; changing bank adds one marker slot. The selected initial bank applies at the start of each run; newline preserves the bank and no final reset is appended. No numeric code assignments are made. Capacity counts six-bit slots, not bytes. A marker and its character must fit together; at the first overflow we stop accepting input, even if a later character would fit. Full-message totals still count the entire text. The eight-bit-per-character network baseline excludes these destination markers. Real host tables, timing, packet overhead, overflow likelihood and recovery are unspecified.

It runs locally in your browser after loading, with no account, tracking or input uploads. Try the example below and discuss what the model teaches and what the original source leaves unanswered.

Website: https://sreenivas-sadhu-prabhakara.github.io/rfc-0006-conversion-budget/
Source: https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0006-conversion-budget
RFC: https://www.rfc-editor.org/rfc/rfc6.txt
Errata: https://www.rfc-editor.org/errata/rfc6

## Small teaching exercise

Load “Alternating case”: aAaA, initial uppercase, capacity 6. Four characters require eight destination slots: four characters plus four markers. Only aAa fits. Change the capacity to 8, then the text to AAAA. Explain why 4 characters can need either 4 or 8 slots in this model.

## Sharing notes

Prepared copy only; no messages or social posts have been sent. The runner will publish and verify the destination links before this kit is ready to share. Adapt the post to your community, invite source-grounded corrections and collect voluntary feedback rather than tracking visitors.
