import axe from 'axe-core';

export async function expectNoA11yViolations(container: HTMLElement): Promise<void> {
  const results = await axe.run(container, {
    rules: {
      'color-contrast': { enabled: true }
    }
  });
  const violations = results.violations;
  if (violations.length > 0) {
    const summary = violations
      .map((v) => `${v.id} (${v.nodes.length} node): ${v.nodes.map((n) => n.target).join(', ')}`)
      .join('\n');
    throw new Error(`Pelanggaran aksesibilitas ditemukan:\n${summary}`);
  }
}
