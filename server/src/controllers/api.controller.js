/**
 * GET /api
 * Returns a welcome message and basic API metadata.
 */
export const getWelcomeMessage = (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Welcome to the Level 1 MERN Stack API',
      endpoints: {
        welcome: 'GET /api',
        health: 'GET /api/health',
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/health
 * Returns backend health status and current ISO timestamp.
 */
export const getHealthStatus = (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Backend is running successfully',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};
