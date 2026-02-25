import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenuService, MenuItem } from '../../services/menu.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  menuItems: MenuItem[] = [];
  selectedCount: number = 0;
  totalValue: number = 0;

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.menuItems = this.menuService.getMenuItems();
    this.updateSummary();
  }

  onCheckboxChange(id: number, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.menuService.updateCheckedStatus(id, checked);
    this.updateSummary();
  }

  private updateSummary() {
    this.selectedCount = this.menuService.getSelectedCount();
    this.totalValue = this.menuService.getTotalValue();
  }
}
