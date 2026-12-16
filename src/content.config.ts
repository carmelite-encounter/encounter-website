import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

function jsonCollection(folder: string) {
  return defineCollection({
    loader: glob({ pattern: '*.json', base: `./src/content/${folder}` }),
  });
}

export const collections = {
  events: jsonCollection('events'),
  policies: jsonCollection('policies'),
  members: jsonCollection('members'),
  groups: jsonCollection('groups'),
  resources: jsonCollection('resources'),
  settings: jsonCollection('settings'),
};
