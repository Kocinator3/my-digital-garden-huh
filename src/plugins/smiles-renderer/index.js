module.exports = {
  setupMarkdown(md) {
    const renderFence = md.renderer.rules.fence;

    md.renderer.rules.fence = (tokens, index, options, env, self) => {
      const token = tokens[index];
      const language = token.info.trim().split(/\s+/, 1)[0].toLowerCase();
      if (language !== "smiles") {
        return renderFence
          ? renderFence(tokens, index, options, env, self)
          : self.renderToken(tokens, index, options, env, self);
      }

      const structures = token.content
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

      if (structures.length === 0) return "";

      const figures = structures.map((smiles) => {
        const escaped = md.utils.escapeHtml(smiles);
        return `<figure class="smiles-item"><svg class="smiles-structure" data-smiles="${escaped}" role="img" aria-label="Molekulární struktura"></svg><figcaption class="smiles-source">SMILES: <code>${escaped}</code></figcaption></figure>`;
      });

      return `<div class="smiles-structures">${figures.join("\n")}</div>\n`;
    };
  },
};
