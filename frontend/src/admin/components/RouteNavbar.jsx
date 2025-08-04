import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const RouteNavbar = () => {
  return (
    <div className="mb-6">
      <div className="flex overflow-x-auto space-x-2 pb-2">
        <NavLink to="/dashboard/overview">
          {({ isActive }) => (
            <Button variant={isActive ? 'default' : 'outline'} size="sm">
              Overview
            </Button>
          )}
        </NavLink>

        <NavLink to="/dashboard/orders">
          {({ isActive }) => (
            <Button variant={isActive ? 'default' : 'outline'} size="sm">
              Orders
            </Button>
          )}
        </NavLink>

        <NavLink to="/dashboard/category">
          {({ isActive }) => (
            <Button variant={isActive ? 'default' : 'outline'} size="sm">
              Category
            </Button>
          )}
        </NavLink>

        <NavLink to="/dashboard/products">
          {({ isActive }) => (
            <Button variant={isActive ? 'default' : 'outline'} size="sm">
              Products
            </Button>
          )}
        </NavLink>
      </div>
    </div>
  );
};

export default RouteNavbar;
