import { Injectable } from '@angular/core';

export interface MenuItem {
  id: number;
  label: string;
  value: number;
  checked: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private menuItems: MenuItem[] = [
    { id: 1, label: 'Пункт 1', value: 100, checked: false },
    { id: 2, label: 'Пункт 2', value: 200, checked: false },
    { id: 3, label: 'Пункт 3', value: 150, checked: false },
    { id: 4, label: 'Пункт 4', value: 300, checked: false },
    { id: 5, label: 'Пункт 5', value: 250, checked: false }
  ];

  getMenuItems() {
    return this.menuItems;
  }

  updateCheckedStatus(id: number, checked: boolean) {
    const item = this.menuItems.find(item => item.id === id);
    if (item) {
      item.checked = checked;
    }
  }

  getSelectedCount() {
    return this.menuItems.filter(item => item.checked).length;
  }

  getTotalValue() {
    return this.menuItems
      .filter(item => item.checked)
      .reduce((sum, item) => sum + item.value, 0);
  }
}
