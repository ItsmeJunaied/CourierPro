import React, { useState } from 'react';
import { Search, Filter, MapPin, Package, MoreVertical } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { DeliveryStatus } from '../../data/enums';
import { formatDeliveryStatus, formatDate, formatPrice } from '../../data/stringFormatters';

const BookingsList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Mock bookings data
  const bookings = [
    {
      id: 'PCL001',
      fromAddress: 'Mumbai, MH',
      toAddress: 'Delhi, DL',
      status: DeliveryStatus.DELIVERED,
      createdAt: new Date('2024-01-10T14:30:00'),
      estimatedDelivery: new Date('2024-01-13T18:00:00'),
      amount: 199
    },
    {
      id: 'PCL002',
      fromAddress: 'Bangalore, KA',
      toAddress: 'Chennai, TN',
      status: DeliveryStatus.OUT_FOR_DELIVERY,
      createdAt: new Date('2024-01-14T10:15:00'),
      estimatedDelivery: new Date('2024-01-16T17:00:00'),
      amount: 99
    },
    {
      id: 'PCL003',
      fromAddress: 'Pune, MH',
      toAddress: 'Hyderabad, TS',
      status: DeliveryStatus.IN_TRANSIT,
      createdAt: new Date('2024-01-15T09:00:00'),
      estimatedDelivery: new Date('2024-01-18T15:00:00'),
      amount: 299
    }
  ];

  const getStatusBadgeVariant = (status: DeliveryStatus) => {
    switch (status) {
      case DeliveryStatus.DELIVERED:
        return 'status-delivered';
      case DeliveryStatus.OUT_FOR_DELIVERY:
        return 'status-in-transit';
      case DeliveryStatus.IN_TRANSIT:
        return 'status-pending';
      default:
        return 'secondary';
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.fromAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.toAddress.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const EmptyState = () => (
    <div className="text-center py-12">
      <img
        src="https://images.unsplash.com/photo-1662100030158-b8c0900c7c83?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxlbXB0eSUyMGJveCUyMHNlYXJjaCUyMGlsbHVzdHJhdGlvbnxlbnwwfDJ8fHwxNzU1NzExNzEyfDA&ixlib=rb-4.1.0&q=85"
        alt="Empty state illustration for no bookings found by Nataliya Smirnova on Unsplash"
        className="w-48 h-48 mx-auto mb-6 opacity-50"
        width={192}
        height={192}
      />
      <h3 className="text-xl font-semibold mb-2">No bookings found</h3>
      <p className="text-muted-foreground mb-6">You haven't made any bookings yet or no results match your search.</p>
      <Button>Book Your First Parcel</Button>
    </div>
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">My Bookings</CardTitle>
          
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by parcel ID, pickup or delivery location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value={DeliveryStatus.BOOKED}>Booked</SelectItem>
                <SelectItem value={DeliveryStatus.PICKED_UP}>Picked Up</SelectItem>
                <SelectItem value={DeliveryStatus.IN_TRANSIT}>In Transit</SelectItem>
                <SelectItem value={DeliveryStatus.OUT_FOR_DELIVERY}>Out for Delivery</SelectItem>
                <SelectItem value={DeliveryStatus.DELIVERED}>Delivered</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          {filteredBookings.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <Card key={booking.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      {/* Booking Info */}
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-lg">#{booking.id}</h3>
                          <Badge className={getStatusBadgeVariant(booking.status)}>
                            {formatDeliveryStatus(booking.status)}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span>{booking.fromAddress}</span>
                          </div>
                          <span>→</span>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4 text-accent" />
                            <span>{booking.toAddress}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Booked: {formatDate(booking.createdAt)}
                          </span>
                          <span className="font-semibold text-primary">
                            {formatPrice(booking.amount)}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <MapPin className="w-4 h-4 mr-2" />
                          Track
                        </Button>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Download Invoice</DropdownMenuItem>
                            <DropdownMenuItem>Raise Issue</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingsList;