import { Request, Response, NextFunction } from "express";
import { storage } from "../storage";

export interface AuditContext {
  orgId: string;
  userId?: string;
  ipAddress?: string;
  userAgent?: string;
}

/**
 * Audit decorator for logging API actions
 */
export function audit(action: string, targetType: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      const req = args.find(arg => arg && arg.method && arg.url) as Request;
      const res = args.find(arg => arg && arg.status && arg.json) as Response;
      
      try {
        // Execute the original method
        const result = await originalMethod.apply(this, args);
        
        // Extract audit context
        const context = extractAuditContext(req);
        
        // Log the action
        if (context.orgId) {
          await storage.createAuditLog({
            org_id: context.orgId,
            actor_user_id: context.userId,
            action: action as any,
            target_type: targetType,
            target_id: extractTargetId(req, result),
            payload: extractPayload(req, result),
            ip_address: context.ipAddress,
            user_agent: context.userAgent,
          });
        }
        
        return result;
      } catch (error) {
        // Log failed action
        const context = extractAuditContext(req);
        if (context.orgId) {
          await storage.createAuditLog({
            org_id: context.orgId,
            actor_user_id: context.userId,
            action: action as any,
            target_type: targetType,
            target_id: extractTargetId(req),
            payload: { error: error instanceof Error ? error.message : 'Unknown error' },
            ip_address: context.ipAddress,
            user_agent: context.userAgent,
          });
        }
        throw error;
      }
    };

    return descriptor;
  };
}

/**
 * Middleware to add audit logging to routes
 */
export function auditMiddleware(action: string, targetType: string) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const originalJson = res.json;
    
    res.json = function (body: any) {
      // Log after successful response
      setImmediate(async () => {
        try {
          const context = extractAuditContext(req);
          if (context.orgId) {
            await storage.createAuditLog({
              org_id: context.orgId,
              actor_user_id: context.userId,
              action: action as any,
              target_type: targetType,
              target_id: extractTargetId(req, body),
              payload: extractPayload(req, body),
              ip_address: context.ipAddress,
              user_agent: context.userAgent,
            });
          }
        } catch (error) {
          console.error('Audit logging failed:', error);
        }
      });
      
      return originalJson.call(this, body);
    };
    
    next();
  };
}

/**
 * Extract audit context from request
 */
function extractAuditContext(req: Request): AuditContext {
  return {
    orgId: (req as any).orgId || (req.headers['x-org-id'] as string),
    userId: (req as any).userId || (req.user as any)?.id,
    ipAddress: req.ip || req.connection.remoteAddress,
    userAgent: req.get('User-Agent'),
  };
}

/**
 * Extract target ID from request or response
 */
function extractTargetId(req: Request, result?: any): string | undefined {
  // Try to get ID from response
  if (result && result.id) {
    return result.id;
  }
  
  // Try to get ID from request params
  if (req.params.id) {
    return req.params.id;
  }
  
  // Try to get ID from request body
  if (req.body && req.body.id) {
    return req.body.id;
  }
  
  return undefined;
}

/**
 * Extract payload for audit log
 */
function extractPayload(req: Request, result?: any): any {
  const payload: any = {};
  
  // Add request method and path
  payload.method = req.method;
  payload.path = req.path;
  
  // Add relevant request body fields (excluding sensitive data)
  if (req.body) {
    const { password, token, ...safeBody } = req.body;
    if (Object.keys(safeBody).length > 0) {
      payload.requestBody = safeBody;
    }
  }
  
  // Add result ID if available
  if (result && result.id) {
    payload.resultId = result.id;
  }
  
  return payload;
}
