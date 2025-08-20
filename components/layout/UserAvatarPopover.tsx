import React from 'react';
import { User, Package, MapPin, Plus, LogOut } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { mockStore } from '../../data/courierMockData';

interface UserAvatarPopoverProps {
  onTabChange: (tab: string) => void;
}

const UserAvatarPopover: React.FC<UserAvatarPopoverProps> = ({ onTabChange }) => {
  const { user } = mockStore;

  const menuItems = [
    { icon: User, label: 'Profile', tab: 'profile' },
    { icon: Package, label: 'My Bookings', tab: 'orders' },
    { icon: MapPin, label: 'Track Order', tab: 'track' },
    { icon: Plus, label: 'Book a Parcel', tab: 'book' },
  ];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="p-4">
          {/* User Info */}
          <div className="flex items-center space-x-3 mb-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-muted/50 rounded-lg">
            <div className="text-center">
              <p className="text-lg font-semibold text-primary">{user.bookedParcels}</p>
              <p className="text-xs text-muted-foreground">Booked Parcels</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-accent">{user.activeDeliveries}</p>
              <p className="text-xs text-muted-foreground">Active Deliveries</p>
            </div>
          </div>

          <Separator className="mb-2" />

          {/* Menu Items */}
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className="w-full justify-start h-9"
                onClick={() => onTabChange(item.tab)}
              >
                <item.icon className="w-4 h-4 mr-3" />
                {item.label}
              </Button>
            ))}
          </div>

          <Separator className="my-2" />

          {/* Logout */}
          <Button
            variant="ghost"
            className="w-full justify-start h-9 text-destructive hover:text-destructive"
            onClick={() => console.log('Logout')}
          >
            <LogOut className="w-4 h-4 mr-3" />
            Logout
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default UserAvatarPopover;