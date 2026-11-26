/**
 * API service module for making HTTP requests.
 * In a real application, Axios or custom fetch instances are configured here.
 */

// Simulated API response delay
const sleep = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export const projectService = {
  /**
   * Fetches mock project statistics.
   */
  async getProjectStats() {
    await sleep(200);
    return {
      totalComponents: 6,
      customHooks: 2,
      pages: 2,
      contextProviders: 1,
      buildTool: 'Vite 8',
      framework: 'React 19',
      cssEngine: 'Tailwind CSS v4',
      status: 'Ready for Production',
    };
  },

  /**
   * Fetches mock team / contributor info.
   */
  async getTeamMembers() {
    await sleep(200);
    return [
      { id: 1, name: 'Santosh', role: 'Full Stack Architect' },
      { id: 2, name: 'Deepali', role: 'UI/UX & Frontend Engineer' },
    ];
  },
};
