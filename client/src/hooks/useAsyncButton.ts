import { useState, useCallback } from "react";
import { useToast } from "./use-toast";

export function useAsyncButton<T = any>(
  fn: (...args: any[]) => Promise<T>, 
  opts?: { retry?: number; timeoutMs?: number; successMessage?: string }
) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();
  
  const retry = opts?.retry ?? 1;
  const timeoutMs = opts?.timeoutMs ?? 30000;
  const successMessage = opts?.successMessage;

  const call = useCallback(async (...args: any[]) => {
    setError(null);
    setIsLoading(true);
    let attempts = 0;
    
    try {
      while (true) {
        attempts++;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
        
        try {
          const promise = fn(...args, { signal: controller.signal });
          const result = await Promise.race([
            promise,
            new Promise((_, reject) => {
              controller.signal.addEventListener('abort', () => 
                reject(new Error('Request timeout'))
              );
            })
          ]);
          
          clearTimeout(timeoutId);
          setIsLoading(false);
          
          if (successMessage) {
            toast({
              title: "Success",
              description: successMessage,
            });
          }
          
          return result;
        } catch (err: any) {
          clearTimeout(timeoutId);
          if (attempts > retry) throw err;
          await new Promise(resolve => setTimeout(resolve, 1000 * attempts));
        }
      }
    } catch (err: any) {
      const errorMessage = err?.message ?? "Request failed";
      setError(errorMessage);
      setIsLoading(false);
      
      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
      
      throw err;
    }
  }, [fn, retry, timeoutMs, successMessage, toast]);

  return { isLoading, error, call, setError };
}
