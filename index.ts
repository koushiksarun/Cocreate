export interface Startup {
  id: string;
  name: string;
  industry: string;
  description: string;
}

export interface AIUpdate {
  id: string;
  content: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  createdAt: Date;
}