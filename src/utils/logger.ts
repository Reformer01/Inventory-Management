import * as Sentry from '@sentry/react';

export type LogLevel = 'info' | 'warn' | 'error';

export type LogMetadata = Record<string, any>;

export interface LogEntry {
  message: string;
  level: LogLevel;
  metadata?: LogMetadata;
  timestamp: string;
}

class LoggingService {
  private static instance: LoggingService;
  private isInitialized = false;

  private constructor() {}

  public static getInstance(): LoggingService {
    if (!LoggingService.instance) {
      LoggingService.instance = new LoggingService();
    }
    return LoggingService.instance;
  }

  public init(dsn: string) {
    if (this.isInitialized) return;

    Sentry.init({
      dsn,
      environment: import.meta.env.MODE,
      tracesSampleRate: 1.0,
      beforeSend(event) {
        if (import.meta.env.DEV) {
          console.log('Sentry event:', event);
        }
        return event;
      },
    });

    this.isInitialized = true;
  }

  public log(level: LogLevel, message: string, metadata?: LogMetadata) {
    const entry: LogEntry = {
      message,
      level,
      metadata,
      timestamp: new Date().toISOString(),
    };

    // Log to console in development
    if (import.meta.env.DEV) {
      const consoleMethod = level === 'error' ? 'error' : level === 'warn' ? 'warn' : 'log';
      console[consoleMethod](`[${entry.timestamp}] ${level.toUpperCase()}: ${message}`, metadata);
    }

    // Send to Sentry based on level
    if (level === 'error') {
      Sentry.captureException(new Error(message), { extra: metadata });
    } else if (level === 'warn') {
      Sentry.captureMessage(message, {
        level: 'warning',
        extra: metadata,
      });
    } else {
      Sentry.addBreadcrumb({
        message,
        data: metadata,
        level: 'info',
      });
    }
  }

  public error(message: string, metadata?: LogMetadata) {
    this.log('error', message, metadata);
  }

  public warn(message: string, metadata?: LogMetadata) {
    this.log('warn', message, metadata);
  }

  public info(message: string, metadata?: LogMetadata) {
    this.log('info', message, metadata);
  }

  public async flush(): Promise<boolean> {
    try {
      await Sentry.flush();
      return true;
    } catch (error) {
      console.error('Failed to flush logs:', error);
      return false;
    }
  }
}

export const logger = LoggingService.getInstance();