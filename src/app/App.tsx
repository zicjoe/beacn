import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { BeacnProvider } from './providers/BeacnProvider';

export default function App() {
  return (
    <BeacnProvider>
      <RouterProvider router={router} />
    </BeacnProvider>
  );
}
