package com.ensolvers.notes_app.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class NoteRequestDTO {

    private String title;
    private String content;
    private List<Long> categoryIds;

    // getters y setters
}