import { dashboardData } from '../data/dummyData';

export const getDashboardData = async () => {
  // Simulate network delay for realism
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(dashboardData);
    }, 800);
  });
};
