import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from './api.service';

// Interfaces moved to a separate file for better organization
export interface Patient {
  id?: string;
  name?: string;
  // Add other patient properties as needed
}

export interface Prescription {
  id?: string;
  name: string;
  dosage?: string;
  dosageUnits?: string;
  frequency?: string;
  route?: string;
  instructions?: string;
  date?: Date;
}

export interface LabOrder {
  id?: string;
  name: string;
  status?: string;
  instructions?: string;
  urgency?: string;
  date?: Date;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [FormsModule, CommonModule],
  standalone: true,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    .dashboard-header {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      padding: 16px 0;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    
    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .dashboard-title {
      font-size: 24px;
      font-weight: 600;
      color: #333;
      margin: 0;
    }
    
    .logout-btn {
      background: #dc2626;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s;
    }
    
    .logout-btn:hover {
      background: #b91c1c;
    }
    
    .dashboard-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 32px 20px;
    }
    
    .card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      margin-bottom: 24px;
      overflow: hidden;
    }
    
    .card-header {
      padding: 20px 24px;
      border-bottom: 1px solid #f1f5f9;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .card-icon {
      width: 40px;
      height: 40px;
      background: #f8fafc;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .card-title {
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin: 0;
      flex: 1;
    }
    
    .result-count {
      background: #f1f5f9;
      color: #64748b;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }
    
    .card-body {
      padding: 24px;
    }
    
    .search-form {
      max-width: 400px;
    }
    
    .form-group {
      margin-bottom: 20px;
    }
    
    .form-group label {
      display: block;
      font-weight: 500;
      color: #333;
      margin-bottom: 8px;
      font-size: 14px;
    }
    
    .form-input {
      width: 100%;
      padding: 12px 16px;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 16px;
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    
    .form-input:focus {
      outline: none;
      border-color: #4285f4;
      box-shadow: 0 0 0 3px rgba(66, 133, 244, 0.1);
    }
    
    .button-group {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    
    .action-btn {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      flex: 1;
      min-width: 140px;
    }
    
    .action-btn.primary {
      background: #FF748C;
      color: white;
    }
    
    .action-btn.primary:hover:not(:disabled) {
      background: #FF748C;
    }
    
    .action-btn.secondary {
      background: #FF748C;
      color: #333;
      border: 1px solid #ddd;
    }
    
    .action-btn.secondary:hover:not(:disabled) {
      background: #FF748C;
    }
    
    .action-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .error-card {
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 24px;
    }
    
    .error-content {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #dc2626;
      font-weight: 500;
    }
    
    .error-icon {
      font-size: 18px;
    }
    
    .results-section {
      display: grid;
      gap: 24px;
    }
    
    .prescription-list,
    .medication-list,
    .lab-order-list {
      display: grid;
      gap: 16px;
    }

    .prescription-item,
    .medication-item,
    .lab-order-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 16px;
      transition: border-color 0.2s;
    }

    .prescription-item:hover,
    .medication-item:hover,
    .lab-order-item:hover {
      border-color: #cbd5e1;
    }

    .prescription-name,
    .medication-name,
    .lab-order-name {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin: 0 0 8px;
    }

    .prescription-value,
    .medication-dose,
    .medication-frequency,
    .lab-order-type,
    .lab-order-reason,
    .lab-order-status {
      color: #64748b;
      margin: 4px 0;
      font-size: 14px;
    }

    .prescription-date,
    .medication-date,
    .lab-order-date {
      color: #94a3b8;
      font-size: 12px;
      font-weight: 500;
    }

    .status-badge {
      display: inline-block;
      padding: 2px 10px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      margin-left: 8px;
      text-transform: capitalize;
    }
    .status-completed {
      background: #d1fae5;
      color: #065f46;
    }
    .status-pending {
      background: #fef3c7;
      color: #92400e;
    }
    .status-cancelled {
      background: #fee2e2;
      color: #991b1b;
    }
    .status-inprogress {
      background: #e0e7ff;
      color: #3730a3;
    }
    
    .empty-state {
      text-align: center;
      padding: 64px 20px;
    }
    
    .empty-icon {
      margin-bottom: 16px;
    }
    
    .empty-title {
      font-size: 18px;
      font-weight: 600;
      color: #64748b;
      margin: 0 0 8px;
    }
    
    .empty-message {
      color: #94a3b8;
      max-width: 400px;
      margin: 0 auto;
      line-height: 1.5;
    }
    
    @media (max-width: 768px) {
      .dashboard-content {
        padding: 20px 16px;
      }
      
      .header-content {
        padding: 0 16px;
      }
      
      .button-group {
        flex-direction: column;
      }
      
      .action-btn {
        min-width: auto;
      }
    }
  `]
})

export class DashboardComponent implements OnInit {
  patientName: string = '';
  patient: Patient | null = null;
  prescriptions: Prescription[] = [];
  labOrders: LabOrder[] = [];
  error: string = '';
  isLoading: boolean = false;
  activeTab: 'prescriptions' | 'labOrders' | null = null;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
  }

  private handleError(error: any): string {
    console.error('API Error:', error);
    return error.error?.error || error.message || 'An unexpected error occurred';
  }

  getPrescriptionsByName() {
    if (!this.patientName) return;
    
    this.error = '';
    this.prescriptions = [];
    this.activeTab = 'prescriptions';
    this.isLoading = true;
    
    this.api.getPrescriptions(this.patientName).subscribe({
      next: (response: any) => {
        this.patient = response.patient || {};
        this.prescriptions = response.prescriptions || [];
        this.isLoading = false;
      },
      error: (error: any) => {
        this.error = this.handleError(error);
        this.isLoading = false;
      }
    });
  }

  getLabOrdersByName() {
    if (!this.patientName) return;
    
    this.error = '';
    this.labOrders = [];
    this.activeTab = 'labOrders';
    this.isLoading = true;
    
    this.api.getLabOrders(this.patientName).subscribe({
      next: (response: any) => {
        this.patient = response.patient || {};
        this.labOrders = response.labOrders || [];
        this.isLoading = false;
      },
      error: (error: any) => {
        this.error = this.handleError(error);
        this.isLoading = false;
      }
    });
  }
  
  isTabActive(tab: 'prescriptions' | 'labOrders'): boolean {
    return this.activeTab === tab;
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}