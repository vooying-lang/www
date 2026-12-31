## Visibility first

Use `spawn` for the concurrent launch point and `.await` for the suspend point. Explicit markup allows code reviewers to directly see task boundaries and potential cancellation points.
