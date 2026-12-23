import { createIoCContainer } from './ioc';

import type { Users } from './services/users';
import type { Logger } from './services/logger';
import type { User } from './types';

const ioc = createIoCContainer();

const renderUsers = async () => {
  const usersService: Users = ioc.resolve('users');
  const users = await usersService.getUsers();

  const listNode = document.getElementById('users-list');

  users.forEach((user: User) => {
    const listItemNode = document.createElement('li');

    listItemNode.innerHTML = user.name;
    listNode.appendChild(listItemNode);
  });
};

const app = () => {
  const config = (window as any).__CONFIG__;
  delete (window as any).__CONFIG__;

  ioc.register('config', config.api);

  renderUsers();
};

window.onload = (event: Event) => {
  const logger: Logger = ioc.resolve('logger');

  logger.info('Page is loaded.');

  app();
};
