export interface FileAdapter {
  execute(): Promise<void>;
}
