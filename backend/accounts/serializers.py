from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            'username',
            'email',
            'first_name',
            'last_name',
            'password',
            'password2',
        ]

    def to_internal_value(self, data):
        forbidden_fields = {'role', 'is_staff', 'is_superuser'}

        supplied_fields = forbidden_fields.intersection(data.keys())

        if supplied_fields:
            raise serializers.ValidationError({
                field: 'This field cannot be assigned during public registration.'
                for field in supplied_fields
            })

        return super().to_internal_value(data)

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                'An account with this email already exists.'
            )
        return value

    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError({
                'password2': 'Passwords do not match.'
            })

        return data

    def create(self, validated_data):
        validated_data.pop('password2')
        password = validated_data.pop('password')

        user = User.objects.create_user(
            password=password,
            role=User.Role.EMPLOYEE,
            is_staff=False,
            is_superuser=False,
            **validated_data
        )

        return user


class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'is_active',
            'date_joined',
        ]

        read_only_fields = [
            'id',
            'username',
            'role',
            'is_active',
            'date_joined',
        ]


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['username'] = user.username
        token['role'] = user.role
        return token

    def validate(self, attrs):
        data = super().validate(attrs)

        data['user'] = {
            'id': self.user.id,
            'username': self.user.username,
            'email': self.user.email,
            'role': self.user.role,
        }

        return data


# Serializer for Admin User Management
class AdminUserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'is_active',
            'date_joined',
        ]

        read_only_fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'date_joined',
        ]

    def validate(self, data):
        user = self.instance
        request = self.context.get('request')

        if user and request:
            # Admin cannot change their own role or deactivate themselves.
            if user.id == request.user.id:
                if 'role' in data and data['role'] != user.role:
                    raise serializers.ValidationError(
                        'You cannot change your own role.'
                    )

                if data.get('is_active') is False:
                    raise serializers.ValidationError(
                        'You cannot deactivate your own account.'
                    )

            # Protect superuser accounts from losing admin access.
            if user.is_superuser:
                if data.get('role', user.role) != 'ADMIN':
                    raise serializers.ValidationError(
                        'Superuser must retain the ADMIN role.'
                    )

                if data.get('is_active') is False:
                    raise serializers.ValidationError(
                        'Superuser account cannot be deactivated here.'
                    )

        return data