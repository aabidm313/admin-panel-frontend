import Pusher from 'pusher-js';
import Echo from 'laravel-echo';

window.Pusher = Pusher;

const echo = new Echo({
  broadcaster: 'pusher',
  key: 'your_app_key', // Replace with your Pusher key from .env
  cluster: 'mt1', // Replace with your cluster
  forceTLS: true,
  encrypted: true,
});

export default echo;