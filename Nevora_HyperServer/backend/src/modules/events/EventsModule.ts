import { EventsService } from './EventsService';
import { EventDefinition } from './EventsTypes';

export class EventsModule {
  constructor(private service: EventsService = new EventsService()) {}

  public createEvent(definition: EventDefinition): string {
    return this.service.createEvent(definition);
  }

  public listEvents(): EventDefinition[] {
    return this.service.getEvents();
  }
}
