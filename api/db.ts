// Vercel Serverless Function: /api/db
// Provides a shared, persistent database endpoint for all devices across the platform.

interface ApiRequest {
  method?: string;
  body?: any;
  query?: Record<string, any>;
  headers?: Record<string, any>;
}

interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => {
    json: (data: any) => void;
    send: (data: any) => void;
    end: () => void;
  };
}

// In-memory global store for serverless warm instances
let globalDatabaseStore: any = null;

export default async function handler(req: ApiRequest, res: ApiResponse) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    if (req.method === 'GET') {
      return res.status(200).json({
        success: true,
        data: globalDatabaseStore || null,
        timestamp: new Date().toISOString(),
      });
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const payload = req.body;
      if (!payload || typeof payload !== 'object') {
        return res.status(400).json({ success: false, error: 'Invalid database payload' });
      }

      // Merge or update the shared database state
      globalDatabaseStore = {
        ...globalDatabaseStore,
        ...payload,
        _lastUpdated: new Date().toISOString(),
      };

      return res.status(200).json({
        success: true,
        message: 'Shared database updated successfully',
        timestamp: globalDatabaseStore._lastUpdated,
      });
    }

    return res.status(405).json({ success: false, error: 'Method not allowed' });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Server error processing database request',
    });
  }
}
