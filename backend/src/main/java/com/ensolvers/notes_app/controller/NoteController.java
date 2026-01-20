package com.ensolvers.notes_app.controller;

import com.ensolvers.notes_app.dto.NoteRequestDTO;
import com.ensolvers.notes_app.model.Note;
import com.ensolvers.notes_app.service.NoteService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "http://localhost:5173")
public class NoteController {

    private final NoteService service;

    public NoteController(NoteService service) {
        this.service = service;
    }

    @PostMapping
    public Note create(@RequestBody Note note) {
        return service.create(note);
    }

    @GetMapping("/active")
    public List<Note> getActiveNotes(
            @RequestParam(required = false) List<Long> categoryIds
    ) {
        return service.getActive(categoryIds);
    }

    @GetMapping("/archived")
    public List<Note> getArchivedNotes(
            @RequestParam(required = false) List<Long> categoryIds
    ) {
        return service.getArchived(categoryIds);
    }


    @PutMapping("/{id}/archive")
    public void toggleArchive(@PathVariable Long id) {
        service.toggleArchive(id);
    }

    @PutMapping("/{id}")
    public Note updateNote(
            @PathVariable Long id,
            @RequestBody NoteRequestDTO dto
    ) {
        return service.updateNote(
                id,
                dto.getTitle(),
                dto.getContent(),
                dto.getCategoryIds()
        );
    }


    // add categories to notes
    @PutMapping("/{noteId}/categories/{categoryId}")
    public Note addCategory(
            @PathVariable Long noteId,
            @PathVariable Long categoryId) {
        return service.addCategory(noteId, categoryId);
    }

    //remove categories from notes
    @DeleteMapping("/{noteId}/categories/{categoryId}")
    public Note removeCategory(
            @PathVariable Long noteId,
            @PathVariable Long categoryId) {
        return service.removeCategory(noteId, categoryId);
    }


    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
