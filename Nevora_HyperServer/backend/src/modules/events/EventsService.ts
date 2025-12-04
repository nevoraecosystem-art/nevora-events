import { EventDefinition } from './EventsTypes';
import { generateUUID } from '../../shared/utils/UUID';

export class EventsService {
  private events: EventDefinition[] = [];

  public createEvent(definition: EventDefinition): string {
    const id = generateUUID();
    this.events.push({ ...definition, id });
    return id;
  }

  public getEvents(): EventDefinition[] {
    return this.events;
  }
}
