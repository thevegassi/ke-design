One cell of the "в цифрах" bento grid — a big figure over a lowercase label.

```jsx
<StatTile value="30 000 000+" label="прослушиваний" />
<StatTile value="туры" label="в 4 странах" radius="0 30px 0 0" />
<StatTile value="1 000+" label="треков" scale={0.5} />
```

- The grid sits on a tropical-indigo (`#9F96FF`) slide; tiles are periwinkle, 16px apart, and bleed off the left edge. Only corners that face open space are rounded (30px).
- A taller side card (periwinkle, 30px radius, 40px padding) beside the grid holds a heading and `ListChip`s on lavender.
- Figures use thin spaces between thousands ("1 000+"), never commas.
