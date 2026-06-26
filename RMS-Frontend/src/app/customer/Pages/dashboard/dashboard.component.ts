import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

        listOfData = [
    {
      id: '#1001',
      rice: 'Basmati Rice',
      quantity: '25 KG',
      status: 'Delivered'
    },
    {
      id: '#1002',
      rice: 'Brown Rice',
      quantity: '10 KG',
      status: 'Pending'
    },
    {
      id: '#1003',
      rice: 'Jasmine Rice',
      quantity: '15 KG',
      status: 'Shipped'
    }
  ];

}
