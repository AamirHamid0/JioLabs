/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Test {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  tat: string; // Turnaround time
  requirement: string; // e.g. "Fasting required"
}

export interface HealthPackage {
  id: string;
  name: string;
  description: string;
  testsIncluded: string[];
  price: number;
  originalPrice: number;
  popular?: boolean;
}

export interface BookingDetails {
  tests: (Test | HealthPackage)[];
  patientName: string;
  phoneNumber: string;
  email: string;
  address: string;
  date: string;
  timeSlot: string;
}
