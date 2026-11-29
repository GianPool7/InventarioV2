import dataSource from './data-source';

async function probar() {
  await dataSource.initialize();
  console.log('Conectado a MySQL');
  await dataSource.destroy();
}

probar();