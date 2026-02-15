import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  imports: [],
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
})
export class PageHeader {
  @Input() icon: string = '';
  @Input() titleStart: string = '';
  @Input() titleHighlight: string = '';
  @Input() subtitle: string = '';
}

