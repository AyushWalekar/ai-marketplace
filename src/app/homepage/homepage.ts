import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DialogModule } from 'primeng/dialog';
import { TextareaModule } from 'primeng/textarea';

interface ApplicationData {
  name: string;
  description: string;
  status: string;
  applicationType: string;
  knowledgeCutOffDate: string;
}

interface ApplicationType {
  name: string;
  description: string;
}

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    DialogModule,
    TextareaModule,
  ],
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.css'],
})
export class HomepageComponent implements OnInit {
  // Hardcoded data - replace with API call
  applications: ApplicationData[] = [
    {
      name: 'Contracts',
      description:
        'Upload and analyze legal contracts. Extract clauses, terms, obligations, and ask questions about compliance or responsibilities.',
      status: 'Active',
      applicationType: 'KNOWARK',
      knowledgeCutOffDate: '2024-12-31',
    },
    {
      name: 'Earnings Call',
      description:
        'Analyze quarterly earnings call documents and transcripts for trends, speaker intent, and financial direction.',
      status: 'Active',
      applicationType: 'EXTERNAL',
      knowledgeCutOffDate: '2024-12-31',
    },
    {
      name: 'Financial Statements',
      description:
        'Query insights from structured and unstructured financial statements like P&L, balance sheets, and footnotes.',
      status: 'Active',
      applicationType: 'KNOWARK',
      knowledgeCutOffDate: '2024-12-31',
    },
    {
      name: 'AskDoc',
      description:
        'Upload a document on the fly and get instant answers. Perfect for one-off analysis or quick lookups.',
      status: 'Active',
      applicationType: 'ASK_DOC',
      knowledgeCutOffDate: '2024-12-31',
    },
  ];

  applicationTypes: ApplicationType[] = [
    {
      name: 'KNOWARK',
      description: 'Secure document-based knowledge application',
    },
    {
      name: 'EXTERNAL',
      description:
        'External Agentic Applications integrated via APIs or external UI',
    },
    {
      name: 'ASK_DOC',
      description: 'Quick document analysis and Q&A',
    },
  ];

  // Filter options
  filterOptions = [
    { label: 'All', value: 'All' },
    { label: 'KNOWARK', value: 'KNOWARK' },
    { label: 'EXTERNAL', value: 'EXTERNAL' },
    { label: 'ASK_DOC', value: 'ASK_DOC' },
  ];

  // Modal states
  showApplicationTypeModal = false;
  showAppConfigurationModal = false;

  // Form data
  selectedApplicationType: ApplicationType | null = null;
  appConfiguration = {
    title: '',
    description: '',
    systemPrompt: '',
    distributionList: '',
    adminEmails: '',
  };

  // Search and filter
  searchText = '';
  selectedFilter = 'All';

  constructor() {}

  ngOnInit() {
    // TODO: Replace with actual API call
    // this.loadApplications();
  }

  // Placeholder API call - commented out
  /*
  loadApplications() {
    // TODO: Implement actual API call
    // this.http.get<ApplicationData[]>('/api/applications').subscribe(
    //   (data) => {
    //     this.applications = data;
    //   },
    //   (error) => {
    //     console.error('Error loading applications:', error);
    //   }
    // );
  }
  */

  openCreateApplicationModal() {
    this.showApplicationTypeModal = true;
  }

  selectApplicationType(appType: ApplicationType) {
    this.selectedApplicationType = appType;
    this.showApplicationTypeModal = false;
    this.showAppConfigurationModal = true;
  }

  saveAppConfiguration() {
    // TODO: Implement actual API call
    console.log('Saving app configuration:', {
      applicationType: this.selectedApplicationType?.name,
      ...this.appConfiguration,
    });

    // Placeholder API call - commented out
    /*
    this.http.post('/api/applications', {
      applicationType: this.selectedApplicationType?.name,
      ...this.appConfiguration
    }).subscribe(
      (response) => {
        console.log('Application created successfully:', response);
        this.resetForm();
        this.loadApplications(); // Reload the list
      },
      (error) => {
        console.error('Error creating application:', error);
      }
    );
    */

    // For now, just reset the form
    this.resetForm();
  }

  resetForm() {
    this.selectedApplicationType = null;
    this.appConfiguration = {
      title: '',
      description: '',
      systemPrompt: '',
      distributionList: '',
      adminEmails: '',
    };
    this.showAppConfigurationModal = false;
  }

  getFilteredApplications() {
    let filtered = this.applications;

    // Filter by search text
    if (this.searchText) {
      filtered = filtered.filter(
        (app) =>
          app.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
          app.description.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    // Filter by type
    if (this.selectedFilter !== 'All') {
      filtered = filtered.filter(
        (app) => app.applicationType === this.selectedFilter
      );
    }

    return filtered;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Inactive':
        return 'status-inactive';
      default:
        return 'status-default';
    }
  }

  getApplicationTypeClass(type: string): string {
    switch (type) {
      case 'KNOWARK':
        return 'type-knowark';
      case 'EXTERNAL':
        return 'type-external';
      case 'ASK_DOC':
        return 'type-askdoc';
      default:
        return 'type-default';
    }
  }
}
