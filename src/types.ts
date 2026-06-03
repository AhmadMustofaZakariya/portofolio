/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  metrics: { label: string; value: string }[];
}

export interface DatasetOption {
  id: string;
  name: string;
  description: string;
  rowsCount: number;
  featuresCount: number;
  features: { name: string; type: string; desc: string }[];
  data: Record<string, any>[];
  preSuggestedQuestions: string[];
  sampleCode: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  text: string;
  timestamp: string;
}
