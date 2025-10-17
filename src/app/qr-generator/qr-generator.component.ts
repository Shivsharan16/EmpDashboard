import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import QRCode from 'qrcode';

@Component({
  selector:'app-qr-generator',
  standalone: true,
  imports: [FormsModule,CommonModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6 text-center p-4 shadow rounded" style="background-color:#f8f9fa;">
          <h2 class="mb-4" style="color: black;">QR Code Generator</h2>

          <div class="input-group mb-3">
            <input [(ngModel)]="inputData" type="text" class="form-control" placeholder="Enter text or URL">
            <button class="btn btn-primary" (click)="generateQR()">Generate</button>
          </div>

          <div *ngIf="qrData" class="my-3">
            <canvas #qrCanvas class="border rounded"></canvas>
          </div>

          <button *ngIf="qrData" class="btn btn-success mt-2" (click)="downloadQR()">Download PNG</button>
        </div>
      </div>
    </div>
  `
})
export class QrGeneratorComponent {
  inputData: string = '';
  qrData: string = '';

  async generateQR() {
    if (!this.inputData.trim()) return;

    this.qrData = this.inputData.trim();
    const canvas = document.querySelector('canvas') as HTMLCanvasElement;
    if (canvas) {
      await QRCode.toCanvas(canvas, this.qrData, { width: 200 });
    }
  }

  downloadQR() {
    const canvas = document.querySelector('canvas') as HTMLCanvasElement;
    if (canvas) {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = 'qrcode.png';
      link.click();
    }
  }
}
