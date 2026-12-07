(() => {
  const renderStructures = () => {
    if (!window.SmilesDrawer) return;

    const theme = document.body.classList.contains("theme-dark") ? "dark" : "light";
    const drawer = new window.SmilesDrawer.SmiDrawer(
      { width: 300, height: 240 },
      {}
    );

    document.querySelectorAll("svg.smiles-structure[data-smiles]").forEach((svg) => {
      if (svg.dataset.rendered === "true") return;
      svg.dataset.rendered = "true";

      try {
        drawer.draw(
          svg.dataset.smiles,
          svg,
          theme,
          () => {},
          (error) => {
            svg.replaceWith(document.createTextNode(`SMILES se nepodařilo vykreslit: ${error.message}`));
          }
        );
      } catch (error) {
        svg.replaceWith(document.createTextNode(`SMILES se nepodařilo vykreslit: ${error.message}`));
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderStructures, { once: true });
  } else {
    renderStructures();
  }
})();
