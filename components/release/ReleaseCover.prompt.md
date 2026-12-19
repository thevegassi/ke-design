A release cover. The artwork, title lettering and artist name belong to the release — pass them as `image` and `children`. The label's only presence is the compact mark.

```jsx
<ReleaseCover image={art} size={600} mark="top">{/* bespoke title lettering */}</ReleaseCover>
<ReleaseCover image={art} size={600} mark="corner" />
```

- Master 3000×3000. Mark only (never the wordmark), about 5% of the edge (148px at 3000), single colour, white or near-black.
- Placement: centred about 10% from the top, or in the bottom-right corner ~5% in. Pick one per cover; never both.
- Title type is bespoke per release — the brand typefaces are not required on covers. Keep the artist name small and tracked out.
- When a cover appears inside a brand frame (post, 1920×1080 video frame, website), round it at 10% of its edge.
