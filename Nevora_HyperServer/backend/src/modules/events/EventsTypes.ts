export interface EventProducer {
  id: string;
  name: string;
  reputationScore: number;
}

export interface EventTicket {
  type: 'general' | 'vip' | 'backstage';
  price: number;
  quantity: number;
}

export interface EventDefinition {
  id?: string;
  title: string;
  description: string;
  startsAt: string;
  producer: EventProducer;
  tickets: EventTicket[];
}
