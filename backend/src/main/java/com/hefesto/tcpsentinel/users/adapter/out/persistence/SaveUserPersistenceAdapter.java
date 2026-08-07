package com.hefesto.tcpsentinel.users.adapter.out.persistence;

import com.hefesto.tcpsentinel.users.application.port.out.FindUserPort;
import com.hefesto.tcpsentinel.users.application.port.out.LoadUsersPort;
import com.hefesto.tcpsentinel.users.application.port.out.SaveUserPort;
import com.hefesto.tcpsentinel.users.application.port.out.UpdateUserPort;
import com.hefesto.tcpsentinel.users.domain.User;

import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RequiredArgsConstructor
class SaveUserPersistenceAdapter implements SaveUserPort, FindUserPort, UpdateUserPort, LoadUsersPort {

    private final UserRepository userRepository;

    @Override
    public void save(User user) {
        UserJpaEntity entity = new UserJpaEntity();
        entity.setId(user.getId());
        entity.setName(user.getName());
        entity.setLastName(user.getLastName());
        entity.setUserName(user.getUserName());
        entity.setPassword(user.getPassword());
        entity.setRol(user.getRole());
        entity.setActive(user.isActive());
        entity.setCreateAt(LocalDateTime.now());
        entity.setModifiedAt(LocalDateTime.now());
        
        userRepository.save(entity);
    }

    @Override
    public Optional<User> findByUserName(String userName) {
        return userRepository.findByUserName(userName)
                .map(entity -> new User(
                        entity.getId(),
                        entity.getName(),
                        entity.getLastName(),
                        entity.getUserName(),
                        entity.getPassword(),
                        entity.getRol(),
                        entity.isActive(),
                        entity.getCreateAt(),
                        entity.getModifiedAt()
                ));
    }

    @Override
    public Optional<User> findById(java.util.UUID id) {
        return userRepository.findById(id)
                .map(entity -> new User(
                        entity.getId(),
                        entity.getName(),
                        entity.getLastName(),
                        entity.getUserName(),
                        entity.getPassword(),
                        entity.getRol(),
                        entity.isActive(),
                        entity.getCreateAt(),
                        entity.getModifiedAt()
                ));
    }

    @Override
    public void update(User user) {
        // Find existing to preserve createAt
        UserJpaEntity existing = userRepository.findById(user.getId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        
        existing.setName(user.getName());
        existing.setLastName(user.getLastName());
        existing.setPassword(user.getPassword());
        existing.setRol(user.getRole());
        existing.setActive(user.isActive());
        existing.setModifiedAt(LocalDateTime.now());

        userRepository.save(existing);
    }

    @Override
    public List<User> loadAllUsers() {
        return userRepository.findAll().stream()
                .map(entity -> new User(
                        entity.getId(),
                        entity.getName(),
                        entity.getLastName(),
                        entity.getUserName(),
                        entity.getPassword(),
                        entity.getRol(),
                        entity.isActive(),
                        entity.getCreateAt(),
                        entity.getModifiedAt()
                ))
                .collect(Collectors.toList());
    }
}
