package com.ensolvers.notes_app.repository;

import com.ensolvers.notes_app.model.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface NoteRepository extends JpaRepository<Note, Long> {
    List<Note> findByArchivedFalse();
    List<Note> findByArchivedTrue();

    /* ✅ FILTER BY CATEGORY (ACTIVE) */
    @Query("""
        SELECT DISTINCT n
        FROM Note n
        JOIN n.categories c
        WHERE n.archived = false
        AND c.id IN :categoryIds
    """)
    List<Note> findActiveByCategoryIds(
            @Param("categoryIds") List<Long> categoryIds
    );

    /* ✅ FILTER BY CATEGORY (ARCHIVED) */
    @Query("""
        SELECT DISTINCT n
        FROM Note n
        JOIN n.categories c
        WHERE n.archived = true
        AND c.id IN :categoryIds
    """)
    List<Note> findArchivedByCategoryIds(
            @Param("categoryIds") List<Long> categoryIds
    );
}