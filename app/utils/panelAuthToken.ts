import { getCookie, setCookie } from './cookie';
const panelToken = 'panel-token';

const save = ({ token, days }: { token: string; days: number }) => {
 setCookie({
  name: panelToken,
  value: token,
  expireDays: days,
 });
};

const get = () => {
 return getCookie(panelToken);
};

const expire = () => {
 setCookie({
  name: panelToken,
  value: '',
  expireDays: -1,
 });
};

export { save, get, expire, panelToken };
