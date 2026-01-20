package com.ensolvers.notes_app.service;

import com.ensolvers.notes_app.model.Note;
import com.ensolvers.notes_app.repository.NoteRepository;
import org.springframework.stereotype.Service;
import com.ensolvers.notes_app.model.Category;
import com.ensolvers.notes_app.repository.CategoryRepository;


import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class NoteService {

    private final NoteRepository repository;
    private final CategoryRepository categoryRepository;

    public NoteService(NoteRepository repository, CategoryRepository categoryRepository) {
        this.repository = repository;
        this.categoryRepository = categoryRepository;
    }

    public Note create(Note note) {
        note.setArchived(false);
        return repository.save(note);
    }

    public List<Note> getActive(List<Long> categoryIds) {
        if (categoryIds == null || categoryIds.isEmpty()) {
            return repository.findByArchivedFalse();
        }
        return repository.findActiveByCategoryIds(categoryIds);
    }

    public List<Note> getArchived(List<Long> categoryIds) {
        if (categoryIds == null || categoryIds.isEmpty()) {
            return repository.findByArchivedTrue();
        }
        return repository.findArchivedByCategoryIds(categoryIds);
    }

    public void toggleArchive(Long id) {
        Note note = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        note.setArchived(!note.isArchived());
        repository.save(note);
    }

    public Note updateNote(
            Long id,
            String title,
            String content,
            List<Long> categoryIds
    ) {
        System.out.println("Category IDs: " + categoryIds);

        Note note = repository.findById(id)
                .orElseThrow();

        note.setTitle(title);
        note.setContent(content);

        if (categoryIds != null && !categoryIds.isEmpty()) {

            Set<Category> existingCategories = note.getCategories();

            Set<Category> newCategories =
                    new HashSet<>(categoryRepository.findAllById(categoryIds));

            existingCategories.addAll(newCategories);

            note.setCategories(existingCategories);
        }


        return repository.save(note);
    }



    public Note addCategory(Long noteId, Long categoryId) {
        Note note = repository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        note.getCategories().add(category);
        return repository.save(note);
    }

    public Note removeCategory(Long noteId, Long categoryId) {
        Note note = repository.findById(noteId)
                .orElseThrow(() -> new RuntimeException("Note not found"));

        note.getCategories()
                .removeIf(category -> category.getId().equals(categoryId));

        return repository.save(note);
    }



    public void delete(Long id) {
        repository.deleteById(id);
    }
}

