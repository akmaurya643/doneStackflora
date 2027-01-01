import { Link as RouterLink } from 'react-router-dom';
import { normalizeInternalUrl } from '../routeUrl.js';

export function Link({ to, ...props }) {
  return <RouterLink to={normalizeInternalUrl(to)} {...props} />;
}
