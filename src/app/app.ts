import { TuiRoot } from "@taiga-ui/core";
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {TuiEditor, TuiEditorTool} from '@taiga-ui/editor';
import {FormControl, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TuiRoot, TuiEditor, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly control = new FormControl();

  readonly tools = [
    TuiEditorTool.Bold,
    TuiEditorTool.Underline,
    TuiEditorTool.List,
  ]
}
