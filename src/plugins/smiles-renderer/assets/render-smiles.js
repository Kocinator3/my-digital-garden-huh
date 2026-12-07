(() => {
  const libraryUrl = "https://unpkg.com/smiles-drawer@2.2.1/dist/smiles-drawer.min.js";

  const showFallback = (svg, message) => {
    const item = svg.closest(".smiles-item");
    if (item) {
      item.classList.add("smiles-error");
      item.dataset.error = message;
    }
    svg.remove();
  };

  const renderStructures = () => {
    if (!window.SmilesDrawer || !window.SmilesDrawer.SmiDrawer) {
      document.querySelectorAll("svg.smiles-structure[data-smiles]").forEach((svg) => {
        showFallback(svg, "Knihovnu SmilesDrawer se nepodařilo načíst.");
      });
      return;
    }

    const theme = document.body.classList.contains("theme-dark") ? "dark" : "light";
    const drawer = new window.SmilesDrawer.SmiDrawer(
      {
        width: 300,
        height: 300,
        scale: 1,
        bondThickness: 1,
        shortBondLength: 0.8,
        bondSpacing: 5.1,
        atomVisualization: "default",
        isomeric: true,
        debug: false,
        terminalCarbons: false,
        explicitHydrogens: true,
        overlapSensitivity: 0.42,
        overlapResolutionIterations: 1,
        compactDrawing: false,
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSizeLarge: 11,
        fontSizeSmall: 3,
        padding: 2,
        experimentalSSSR: true,
        kkThreshold: 0.1,
        kkInnerThreshold: 0.1,
        kkMaxIteration: 20000,
        kkMaxInnerIteration: 50,
        kkMaxEnergy: 1e9,
      },
      {
        fontSize: 9,
        fontFamily: "Arial, Helvetica, sans-serif",
        spacing: 10,
        plus: { size: 9, thickness: 1 },
        arrow: { length: 120, headSize: 6, thickness: 1, margin: 3 },
      }
    );

    document.querySelectorAll("svg.smiles-structure[data-smiles]").forEach((svg) => {
      try {
        drawer.draw(
          svg.dataset.smiles,
          svg,
          theme,
          () => {
            const item = svg.closest(".smiles-item");
            if (item) item.classList.add("smiles-rendered");
          },
          (error) => {
            showFallback(svg, `SMILES se nepodařilo vykreslit: ${error.message}`);
          }
        );
      } catch (error) {
        showFallback(svg, `SMILES se nepodařilo vykreslit: ${error.message}`);
      }
    });
  };

  const loadLibrary = () => {
    if (window.SmilesDrawer) {
      renderStructures();
      return;
    }

    const script = document.createElement("script");
    script.src = libraryUrl;
    script.onload = renderStructures;
    script.onerror = () => {
      document.querySelectorAll("svg.smiles-structure[data-smiles]").forEach((svg) => {
        showFallback(svg, "Knihovnu SmilesDrawer se nepodařilo načíst.");
      });
    };
    document.head.appendChild(script);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadLibrary, { once: true });
  } else {
    loadLibrary();
  }
})();
